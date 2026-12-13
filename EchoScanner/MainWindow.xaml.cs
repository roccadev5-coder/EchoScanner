using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Animation;
using System.Diagnostics;
using System.IO;
using EchoScanner.Core.Models;
using EchoScanner.Core.Services;
using EchoScanner.UI.Services;
using EchoScanner.UI.Views;

namespace EchoScanner.UI;

public partial class MainWindow : Window
{
    private ScanEngine? _scanEngine;
    private WebhookSender? _webhookSender;
    private bool _termsAccepted;
    private bool _termsAtEnd;
    private bool _scanning;
    private ScanResult? _pendingResult;
    private ScanningView? _activeScanView;

    public MainWindow()
    {
        InitializeComponent();
        var backgroundVideoPath = Path.Combine(AppContext.BaseDirectory, "charles do bronx.mp4");
        if (!File.Exists(backgroundVideoPath))
        {
            var embeddedVideoName = typeof(MainWindow).Assembly.GetManifestResourceNames()
                .FirstOrDefault(name => name.EndsWith("charles do bronx.mp4", StringComparison.OrdinalIgnoreCase));
            if (embeddedVideoName != null)
            {
                var videoCacheDirectory = Path.Combine(Path.GetTempPath(), "EchoScanner");
                Directory.CreateDirectory(videoCacheDirectory);
                backgroundVideoPath = Path.Combine(videoCacheDirectory, "charles do bronx.mp4");
                using var embeddedVideo = typeof(MainWindow).Assembly.GetManifestResourceStream(embeddedVideoName);
                if (embeddedVideo != null)
                {
                    using var cachedVideo = File.Create(backgroundVideoPath);
                    embeddedVideo.CopyTo(cachedVideo);
                }
            }
        }
        if (File.Exists(backgroundVideoPath))
        {
            BackgroundVideo.Source = new System.Uri(backgroundVideoPath, System.UriKind.Absolute);
            BackgroundVideo.MediaEnded += (_, _) =>
            {
                BackgroundVideo.Position = TimeSpan.Zero;
                BackgroundVideo.Play();
            };
            BackgroundVideo.MediaFailed += (_, _) => BackgroundVideo.Visibility = Visibility.Collapsed;
        }
        Loaded += (_, _) =>
        {
            if (BackgroundVideo.Source != null) BackgroundVideo.Play();
            DeclineButton.Focus();
        };
        UpdatePinSlots();
        Closed += (_, _) => _activeScanView?.StopTimer();
    }

    private void InitializeServices()
    {
        var config = ConfigService.LoadConfig();
        VersionText.Text = $"v{config.Scanner.Version}";
        _webhookSender = new WebhookSender(config.BotApi.SubmitResultUrl, config.BotApi.SharedSecret);
    }

    private async void AcceptButton_Click(object sender, RoutedEventArgs e)
    {
        if (_termsAccepted || !_termsAtEnd) return;
        _termsAccepted = true;
        AcceptButton.IsEnabled = false;
        AgreementView.Visibility = Visibility.Collapsed;
        LoadingView.Visibility = Visibility.Visible;

        LoadingOrbitRotation.BeginAnimation(RotateTransform.AngleProperty, new DoubleAnimation(0, 360, TimeSpan.FromMilliseconds(1350))
        {
            RepeatBehavior = RepeatBehavior.Forever
        });
        LoadingProgressFill.BeginAnimation(WidthProperty, new DoubleAnimation(0, 190, TimeSpan.FromMilliseconds(1850))
        {
            EasingFunction = new QuadraticEase { EasingMode = EasingMode.EaseInOut }
        });

        await Task.Delay(2050);
        if (!IsLoaded) return;

        LoadingOrbitRotation.BeginAnimation(RotateTransform.AngleProperty, null);
        LoadingView.Visibility = Visibility.Collapsed;
        PinEntryView.Visibility = Visibility.Visible;
        PinTextBox.Focus();
    }

    private void TermsScroll_ScrollChanged(object sender, ScrollChangedEventArgs e)
    {
        if (TermsScroll.ScrollableHeight <= 0)
        {
            ReadProgressText.Text = "100%";
            AcceptButton.Content = "I Agree";
            AcceptButton.Style = (Style)FindResource("PrimaryButton");
            AcceptButton.IsEnabled = true;
            ScrollInstruction.Text = "Terms reviewed";
            _termsAtEnd = true;
            return;
        }

        double ratio = Math.Clamp(TermsScroll.VerticalOffset / TermsScroll.ScrollableHeight, 0, 1);
        int percent = (int)Math.Floor(ratio * 100);
        ReadProgressText.Text = $"{percent}%";
        _termsAtEnd = ratio >= 0.995;
        AcceptButton.IsEnabled = _termsAtEnd;
        AcceptButton.Content = _termsAtEnd ? "I Agree" : $"{percent}% read";
        AcceptButton.Style = _termsAtEnd ? (Style)FindResource("PrimaryButton") : (Style)FindResource("QuietButton");
        ScrollInstruction.Text = _termsAtEnd ? "Terms reviewed" : "↓ Scroll to the bottom to continue";
    }

    private void DeclineButton_Click(object sender, RoutedEventArgs e) => Close();

    private void PinSlots_MouseLeftButtonDown(object sender, MouseButtonEventArgs e)
    {
        PinTextBox.Focus();
        PinTextBox.CaretIndex = PinTextBox.Text.Length;
    }

    private void PinTextBox_SelectionChanged(object sender, RoutedEventArgs e) => UpdatePinSlots();
    private void PinTextBox_FocusChanged(object sender, KeyboardFocusChangedEventArgs e) => UpdatePinSlots();

    private void PinTextBox_PreviewTextInput(object sender, TextCompositionEventArgs e)
    {
        e.Handled = e.Text.Any(character => !char.IsAsciiDigit(character));
    }

    private void PinTextBox_TextChanged(object sender, TextChangedEventArgs e)
    {
        string digits = new(PinTextBox.Text.Where(char.IsAsciiDigit).Take(8).ToArray());
        if (digits != PinTextBox.Text)
        {
            int caret = PinTextBox.CaretIndex;
            PinTextBox.Text = digits;
            PinTextBox.CaretIndex = Math.Min(caret, digits.Length);
        }
        UpdatePinSlots();
        PinStatus.Visibility = Visibility.Collapsed;
    }

    private void UpdatePinSlots()
    {
        if (PinSlots == null || PinTextBox == null) return;
        const int count = 8;
        PinSlots.ItemsSource = Enumerable.Range(0, count).Select(index => new
        {
            Character = index < PinTextBox.Text.Length ? PinTextBox.Text[index].ToString() : string.Empty,
            Selected = PinTextBox.IsKeyboardFocusWithin && (PinTextBox.SelectionLength > 0
                ? index >= PinTextBox.SelectionStart && index < PinTextBox.SelectionStart + PinTextBox.SelectionLength
                : index == Math.Min(PinTextBox.CaretIndex, count - 1))
        }).ToArray();
    }

    private void PinTextBox_KeyDown(object sender, KeyEventArgs e)
    {
        if (e.Key != Key.Enter) return;
        e.Handled = true;
        ContinueButton_Click(sender, e);
    }

    private void ContinueButton_Click(object sender, RoutedEventArgs e)
    {
        if (!_termsAccepted || _scanEngine != null) return;
        if (PinTextBox.Text.Length == 0)
        {
            PinStatus.Text = "Digite qualquer número para continuar.";
            PinStatus.Visibility = Visibility.Visible;
            return;
        }

        _scanEngine = new ScanEngine();
        PinEntryView.Visibility = Visibility.Collapsed;
        BeginScanView.Visibility = Visibility.Visible;
        BeginStatusText.Text = "PIN accepted";
        BeginScanButton.Focus();
    }

    private void TitleBar_MouseLeftButtonDown(object sender, MouseButtonEventArgs e)
    {
        if (e.ChangedButton == MouseButton.Left && e.LeftButton == MouseButtonState.Pressed)
        {
            try { DragMove(); } catch (InvalidOperationException) { }
        }
    }

    private void MinimizeButton_Click(object sender, RoutedEventArgs e) => WindowState = WindowState.Minimized;
    private void CloseButton_Click(object sender, RoutedEventArgs e) => Close();
    private void MainFrame_Navigated(object sender, System.Windows.Navigation.NavigationEventArgs e)
    {
        while (MainFrame.CanGoBack) MainFrame.RemoveBackEntry();
    }
    private void DiscordButton_Click(object sender, RoutedEventArgs e)
    {
        Process.Start(new ProcessStartInfo("https://discord.gg/rzVj5b8ScD") { UseShellExecute = true });
    }

    private async void BeginScanButton_Click(object sender, RoutedEventArgs e)
    {
        if (!_termsAccepted || _scanning || _scanEngine == null) return;
        _scanning = true;
        BeginScanButton.IsEnabled = false;
        BeginScanView.Visibility = Visibility.Collapsed;
        SetScanAppearance(true);
        var scanningView = new ScanningView();
        _activeScanView = scanningView;
        MainFrame.Content = scanningView;
        MainFrame.Visibility = Visibility.Visible;
        try
        {
            if (_webhookSender == null) InitializeServices();
            if (_pendingResult == null)
            {
                var progress = new Progress<ScanProgress>(p =>
                {
                    if (_scanning && IsLoaded) scanningView.UpdateProgress(p);
                });
                _pendingResult = await Task.Run(() => _scanEngine.ExecuteScanAsync(progress));
            }
            if (!IsLoaded) return;
            scanningView.UpdateProgress(new ScanProgress(100, "Publishing scan results...", "Publishing", ScanPhase.Publishing));
            var response = await _webhookSender!.SendScanResultAsync(_pendingResult);
            if (!IsLoaded) return;
            if (response == null || !response.Success ||
                !Uri.TryCreate(response.Url, UriKind.Absolute, out var uri) ||
                (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps))
                throw new InvalidOperationException("The result server did not return a valid report link.");

            scanningView.StopTimer();
            var completion = new CompletionView();
            completion.SetResult(response.Url, _pendingResult.Summary.OverallStatus == "clean",
                _pendingResult.Summary.TotalDetections, _pendingResult.DurationSeconds);
            MainFrame.Content = completion;
            _pendingResult = null;
        }
        catch (Exception)
        {
            if (!IsLoaded) return;
            MainFrame.Content = null;
            MainFrame.Visibility = Visibility.Collapsed;
            SetScanAppearance(false);
            BeginScanView.Visibility = Visibility.Visible;
            BeginScanButton.Content = _pendingResult == null ? "Retry Scan" : "Retry Upload";
            BeginStatusText.Text = _pendingResult == null
                ? "The scan could not finish. Click Retry Scan."
                : "Could not publish the report. Click Retry Upload.";
            BeginStatusText.Foreground = new SolidColorBrush(Color.FromRgb(141, 184, 255));
        }
        finally
        {
            scanningView.StopTimer();
            _activeScanView = null;
            _scanning = false;
            BeginScanButton.IsEnabled = true;
        }
    }

    private void SetScanAppearance(bool scanning)
    {
        WindowSurface.Background = scanning ? Brushes.Transparent : new SolidColorBrush((Color)ColorConverter.ConvertFromString("#090909"));
        TitleBar.Background = new SolidColorBrush((Color)ColorConverter.ConvertFromString("#101010"));
        FooterRow.Height = new GridLength(scanning ? 0 : 25);
        AccentRow.Height = new GridLength(scanning ? 0 : 6);
        Footer.Visibility = AccentStrip.Visibility = scanning ? Visibility.Collapsed : Visibility.Visible;
    }

}
