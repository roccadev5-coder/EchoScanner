using System;
using System.Windows.Controls;

namespace EchoScanner.UI.Views;

public partial class CompletionView : Page
{
    public CompletionView()
    {
        InitializeComponent();
    }

    public void SetResult(string url, bool isClean, int totalDetections, double durationSeconds = 0)
    {
        StatusMark.Fill = isClean
            ? new System.Windows.Media.SolidColorBrush(System.Windows.Media.Color.FromRgb(148, 212, 174))
            : new System.Windows.Media.SolidColorBrush(System.Windows.Media.Color.FromRgb(221, 184, 129));
        StatusGlyph.Text = isClean ? "✓" : "!";
        TitleText.Text = isClean ? "No indicators found" : $"{totalDetections} indicators to review";
        SubText.Text = isClean
            ? $"Completed in {FormatDuration(durationSeconds)}. The report was sent to the configured endpoint."
            : $"Completed in {FormatDuration(durationSeconds)}. Review the report for context; findings are not an automatic verdict.";
        if (Uri.TryCreate(url, UriKind.Absolute, out var reportUri))
            ToolTip = reportUri.ToString();
    }

    private static string FormatDuration(double seconds)
    {
        if (!double.IsFinite(seconds) || seconds < 0) seconds = 0;
        long total = (long)Math.Min(Math.Round(seconds), int.MaxValue);
        long minutes = total / 60;
        long remainingSeconds = total % 60;
        return minutes > 0 ? $"{minutes}m{remainingSeconds}s" : $"{remainingSeconds}s";
    }
}
