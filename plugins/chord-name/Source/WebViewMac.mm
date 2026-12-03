// Makes the editor's web view transparent until its page draws, so the window shows the editor's dark background
// instead of WebKit's white. JUCE's WebBrowserComponent keeps its WKWebView in a child NSViewComponent and has no
// background option on macOS.
#include <juce_gui_extra/juce_gui_extra.h>

#import <WebKit/WebKit.h>

// Called from ChordName.cpp.
void makeWebViewTransparent (juce::Component& browser);
void makeWebViewTransparent (juce::Component& browser)
{
    for (auto* child : browser.getChildren())
    {
        auto* holder = dynamic_cast<juce::NSViewComponent*> (child);
        NSView* view = holder != nullptr ? (__bridge NSView*) holder->getView() : nil;

        if (! [view isKindOfClass: [WKWebView class]])
            continue;

        // "drawsBackground" is not documented for WKWebView, so an unknown key only leaves the white background.
        @try
        {
            [view setValue: @NO forKey: @"drawsBackground"];
        }
        @catch (NSException*)
        {
        }
    }
}
