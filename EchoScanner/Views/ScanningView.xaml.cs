using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;
using System.Windows.Media.Animation;
using System.Windows.Shapes;
using ShapePath = System.Windows.Shapes.Path;
using EchoScanner.Core.Models;

namespace EchoScanner.UI.Views;

public partial class ScanningView : Page
{
    private const double ProgressBarWidth = 430;
    private readonly Stopwatch _animationClock = new();
    private readonly List<FallingGear> _gears = new();
    private bool _isAnimating;
    private ScanScene _scene;

    private enum ScanScene { Magnifier, Gears, Analysis }

    private sealed record FallingGear(FrameworkElement Element, RotateTransform Rotation,
        double X, double Size, double Offset, double Duration, double Spin);

    public ScanningView()
    {
        InitializeComponent();
        BuildGears();
        BuildAnalysisTrack();
    }

    private void View_Loaded(object sender, RoutedEventArgs e)
    {
        if (_isAnimating) return;
        _isAnimating = true;
        _animationClock.Start();
        CompositionTarget.Rendering += AnimateScene;
        RenderScene(_animationClock.Elapsed.TotalSeconds);
    }

    private void View_Unloaded(object sender, RoutedEventArgs e) => StopTimer();

    private void AnimateScene(object? sender, EventArgs e) => RenderScene(_animationClock.Elapsed.TotalSeconds);

    private void RenderScene(double seconds)
    {
        switch (_scene)
        {
            case ScanScene.Magnifier:
                double angle = seconds * .72;
                MagnifierPosition.X = Math.Cos(angle) * 64 - 7;
                MagnifierPosition.Y = Math.Sin(angle) * 64 - 7;
                break;
            case ScanScene.Gears:
                foreach (var gear in _gears)
                {
                    double cycle = (seconds / gear.Duration + gear.Offset) % 1;
                    Canvas.SetTop(gear.Element, -gear.Size + cycle * (143 + gear.Size * 2));
                    Canvas.SetLeft(gear.Element, gear.X + Math.Sin(seconds * .7 + gear.Offset * 6) * 18);
                    gear.Rotation.Angle = seconds * gear.Spin + gear.Offset * 360;
                }
                break;
            case ScanScene.Analysis:
                // The repeating strip slides in both directions while covering the viewport.
                AnalysisPosition.X = -105 + Math.Sin(seconds * .45) * 100;
                break;
        }
    }

    public void UpdateProgress(int percentage, string message, string category)
        => UpdateProgress(new ScanProgress(percentage, message, category, InferPhase(category)));

    private static ScanPhase InferPhase(string? category) => category?.Trim().ToUpperInvariant() switch
    {
        "SYSTEM" => ScanPhase.Initializing,
        "PROCESSES" or "MEMORY" or "STRING DETECTIONS" => ScanPhase.Processes,
        "REGISTRY" or "FILESYSTEM" or "EVENT LOGS" or "PREFETCH" or "DRIVERS" or
        "SYSTEM INTEGRITY" or "YARA RULES" or "KERNEL SECURITY" or "DOWNLOADS" or
        "REMOTE ACCESS" or "STATIC FILE ANALYSIS" => ScanPhase.Heuristics,
        "CUSTOMS" => ScanPhase.CustomDetections,
        "SUMMARY" => ScanPhase.Finalizing,
        "PUBLISHING" => ScanPhase.Publishing,
        "COMPLETE" => ScanPhase.Complete,
        _ => ScanPhase.Unspecified
    };

    public void UpdateProgress(ScanProgress progress)
    {
        ArgumentNullException.ThrowIfNull(progress);
        if (!Dispatcher.CheckAccess())
        {
            Dispatcher.Invoke(() => UpdateProgress(progress));
            return;
        }

        int percentage = Math.Clamp(progress.Percentage, 0, 100);
        string message = progress.Message ?? string.Empty;
        // The engine supplies the phase. A new/unknown category must never prematurely show heuristics.
        ScanPhase phase = progress.Phase;
        _scene = phase switch
        {
            ScanPhase.Initializing or ScanPhase.Processes => ScanScene.Magnifier,
            ScanPhase.Heuristics => ScanScene.Analysis,
            ScanPhase.CustomDetections => ScanScene.Gears,
            _ => _scene
        };

        MagnifierScene.Visibility = _scene == ScanScene.Magnifier ? Visibility.Visible : Visibility.Collapsed;
        GearScene.Visibility = _scene == ScanScene.Gears ? Visibility.Visible : Visibility.Collapsed;
        AnalysisScene.Visibility = _scene == ScanScene.Analysis ? Visibility.Visible : Visibility.Collapsed;
        StatusMessage.Text = phase switch
        {
            ScanPhase.Initializing => "Collecting system information...",
            ScanPhase.Processes => "Scanning processes...",
            ScanPhase.Heuristics => "Running heuristic analysis...",
            ScanPhase.CustomDetections => string.IsNullOrWhiteSpace(StatusMessage.Text) ? "Running heuristic analysis..." : StatusMessage.Text,
            ScanPhase.Publishing => "Publishing scan results...",
            ScanPhase.Finalizing or ScanPhase.Complete => "Preparing scan results...",
            _ => string.IsNullOrWhiteSpace(message) ? StatusMessage.Text : message
        };

        // Nomes de scripts customizados não são exibidos: a interface deve ficar limpa.
        CategoryText.Text = string.Empty;
        CategoryText.Visibility = Visibility.Collapsed;
        PercentageText.Text = $"{percentage}%";
        PercentageText.Margin = new Thickness(Math.Clamp(ProgressBarWidth * percentage / 100 + 9, 9, ProgressBarWidth - 36), 0, 0, 0);

        ProgressFill.BeginAnimation(WidthProperty, new DoubleAnimation
        {
            To = ProgressBarWidth * percentage / 100,
            Duration = TimeSpan.FromMilliseconds(240),
            EasingFunction = new QuadraticEase { EasingMode = EasingMode.EaseOut }
        });
        RenderScene(_animationClock.Elapsed.TotalSeconds);
    }

    private void BuildGears()
    {
        AddGear(50, 18, .60, 5.8, 22, "#77777C");
        AddGear(150, 24, .43, 4.5, -28, "#A0A0A5");
        AddGear(255, 31, .34, 6.2, 19, "#C5C5C9");
        AddGear(360, 22, .43, 5.5, -24, "#8C8C91");
        AddGear(460, 27, .60, 7.2, 17, "#B0B0B5");
    }

    private void AddGear(double x, double size, double offset, double duration, double spin, string color)
    {
        var geometry = new StreamGeometry();
        using (var context = geometry.Open())
        {
            const int sides = 6;
            for (int i = 0; i < sides; i++)
            {
                double angle = Math.PI * 2 * i / sides - Math.PI / 2;
                var point = new Point(12 + Math.Cos(angle) * 11, 12 + Math.Sin(angle) * 11);
                if (i == 0) context.BeginFigure(point, true, true);
                else context.LineTo(point, true, true);
            }
        }
        geometry.Freeze();
        var rotation = new RotateTransform();
        var gear = new ShapePath
        {
            Data = geometry, Fill = (Brush)new BrushConverter().ConvertFromString(color)!,
            Stretch = Stretch.Fill, Width = size, Height = size,
            RenderTransformOrigin = new Point(.5, .5), RenderTransform = rotation
        };
        GearScene.Children.Add(gear);
        _gears.Add(new FallingGear(gear, rotation, x, size, offset, duration, spin));
    }

    private void BuildAnalysisTrack()
    {
        var wire = new ShapePath
        {
            Data = Geometry.Parse("M -150,102 C -70,102 -35,45 35,55 S 165,143 235,98 S 365,42 435,66 S 565,126 635,84 S 765,42 835,68 S 965,120 1035,70"),
            Stroke = new SolidColorBrush(Color.FromRgb(90, 123, 98)), StrokeThickness = 2
        };
        AnalysisTrack.Children.Add(wire);
        for (int i = -1; i < 6; i++)
        {
            double x = 174 * i + 192;
            double y = i % 2 == 0 ? 84 : 53;
            var node = new Ellipse
            {
                Width = 8, Height = 8,
                Fill = new SolidColorBrush(Color.FromRgb(148, 212, 174)),
                Stroke = new SolidColorBrush(Color.FromRgb(213, 231, 216)), StrokeThickness = 1
            };
            Canvas.SetLeft(node, x - 4);
            Canvas.SetTop(node, y - 4);
            AnalysisTrack.Children.Add(node);

            var card = new Border
            {
                Width = 132, Height = 54, CornerRadius = new CornerRadius(8),
                BorderBrush = new SolidColorBrush(Color.FromRgb(57, 75, 61)), BorderThickness = new Thickness(1),
                Background = new SolidColorBrush(Color.FromRgb(27, 36, 30)),
                Child = CreateCardContents(i % 2 == 0)
            };
            Canvas.SetLeft(card, x - 66);
            Canvas.SetTop(card, y + 13);
            AnalysisTrack.Children.Add(card);
        }
    }

    private static Canvas CreateCardContents(bool outlined)
    {
        var lines = new Canvas();
        var label = new TextBlock
        {
            Text = outlined ? "PROCESS REVIEW" : "FILE EVIDENCE",
            Foreground = new SolidColorBrush(Color.FromRgb(222, 230, 222)),
            FontSize = 9, FontWeight = FontWeights.SemiBold
        };
        Canvas.SetLeft(label, 12); Canvas.SetTop(label, 10); lines.Children.Add(label);
        var line = new Rectangle
        {
            Width = outlined ? 94 : 67, Height = 3, RadiusX = 1.5, RadiusY = 1.5,
            Fill = new SolidColorBrush(outlined ? Color.FromRgb(148, 212, 174) : Color.FromRgb(112, 133, 115))
        };
        Canvas.SetLeft(line, 12); Canvas.SetTop(line, 31); lines.Children.Add(line);
        return lines;
    }

    // Kept for the window's existing scan lifecycle API.
    public void StopTimer()
    {
        if (!Dispatcher.CheckAccess()) { Dispatcher.Invoke(StopTimer); return; }
        if (_isAnimating) CompositionTarget.Rendering -= AnimateScene;
        _isAnimating = false;
        _animationClock.Stop();
        double finalWidth = ProgressFill.ActualWidth;
        ProgressFill.BeginAnimation(WidthProperty, null);
        ProgressFill.Width = finalWidth;
    }
}
