import PadlightUI
import SwiftUI

@main
struct PadlightApp: App {
    @NSApplicationDelegateAdaptor private var delegate: AppDelegate

    var body: some SwiftUI.Scene {
        MenuBarExtra {
            PanelView(model: delegate.model)
        } label: {
            MenuBarIcon(model: delegate.model)
        }
        .menuBarExtraStyle(.window)
    }
}

/// Filled while everything this Mac needs is connected.
private struct MenuBarIcon: View {
    @ObservedObject var model: AppModel

    var body: some View {
        Image(systemName: model.isReady ? "square.grid.3x3.fill" : "square.grid.3x3")
            .accessibilityLabel(model.isReady ? "Padlight, connected" : "Padlight, not connected")
    }
}

@MainActor
final class AppDelegate: NSObject, NSApplicationDelegate {
    let model = AppModel()

    func applicationDidFinishLaunching(_ notification: Notification) { model.start() }
    func applicationWillTerminate(_ notification: Notification) { model.stop() }
}
