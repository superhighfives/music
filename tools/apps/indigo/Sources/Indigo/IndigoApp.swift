import AppKit
import IndigoUI
import SwiftUI

@main
struct IndigoApp: App {
    @NSApplicationDelegateAdaptor private var delegate: AppDelegate

    var body: some SwiftUI.Scene {
        MenuBarExtra {
            PanelView(model: delegate.model).background(MenuBarPin())
        } label: {
            MenuBarIcon(model: delegate.model)
        }
        .menuBarExtraStyle(.window)
    }
}

/// Keeps the panel the size of its content, with its top 2 points under the menu bar icon, where macOS opens it.
/// When the content gets shorter, the menu bar extra's window keeps its bottom edge, so the panel drops away from
/// the menu bar. This view sits behind the content, so it has the content's size.
private struct MenuBarPin: NSViewRepresentable {
    func makeNSView(context: Context) -> NSView { PinView() }
    func updateNSView(_ view: NSView, context: Context) {}

    final class PinView: NSView {
        override func viewDidMoveToWindow() {
            super.viewDidMoveToWindow()
            pin()
        }

        // In the same layout pass as the content's change, so no frame shows the old size.
        override func setFrameSize(_ size: NSSize) {
            super.setFrameSize(size)
            pin()
        }

        private func pin() {
            guard let window, let screen = window.screen, frame.height > 0 else { return }
            // Indigo's status item is the status bar window on this screen. The others sit off screen.
            let icon = NSApp.windows.first { $0.className == "NSStatusBarWindow" && $0.frame.minY >= screen.visibleFrame.maxY }
            let top = (icon?.frame.minY ?? screen.visibleFrame.maxY) - 2
            // Whole points, as the window rounds its frame. Otherwise every check finds a half-point difference.
            let height = frame.height.rounded(.up)
            let target = NSRect(x: window.frame.minX, y: top - height, width: window.frame.width, height: height)
            if abs(window.frame.maxY - top) >= 1 || abs(window.frame.height - height) >= 1 {
                window.setFrame(target, display: true, animate: false)
            }
        }
    }
}

/// Filled while everything this Mac needs is connected.
private struct MenuBarIcon: View {
    @ObservedObject var model: AppModel

    var body: some View {
        Image(systemName: model.isReady ? "square.grid.3x3.fill" : "square.grid.3x3")
            .accessibilityLabel(model.isReady ? "Indigo, connected" : "Indigo, not connected")
    }
}

@MainActor
final class AppDelegate: NSObject, NSApplicationDelegate {
    let model = AppModel()

    func applicationDidFinishLaunching(_ notification: Notification) { model.start() }
    func applicationWillTerminate(_ notification: Notification) { model.stop() }
}
