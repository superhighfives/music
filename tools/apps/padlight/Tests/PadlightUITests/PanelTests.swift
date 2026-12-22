import AppKit
import PadlightCore
import SwiftUI
import XCTest
@testable import PadlightMIDI
@testable import PadlightUI

@MainActor
final class PanelTests: XCTestCase {
    private func model() throws -> AppModel {
        let defaults = try XCTUnwrap(UserDefaults(suiteName: "PanelTests"))
        defaults.removePersistentDomain(forName: "PanelTests")
        return AppModel(defaults: defaults)
    }

    func testRemembersTheConfiguration() throws {
        let first = try model()
        first.configuration.role = .controller
        first.configuration.host = "Air"
        first.configuration.tuning.layout = .inKey4ths
        let second = AppModel(defaults: try XCTUnwrap(UserDefaults(suiteName: "PanelTests")))
        XCTAssertEqual(second.configuration, first.configuration)
    }

    /// Lays the panel out for each role. With PADLIGHT_SNAPSHOTS set to a folder, it also writes pictures there.
    func testPanelLaysOut() throws {
        let model = try model()
        try snapshot(PanelView(model: model), "both-not-found")
        XCTAssertFalse(model.isReady)

        var engine = Engine(tuning: Tuning(key: 2, scaleID: "minor"))
        _ = engine.receive(Message(0x90, 73, 100))
        var status = Status()
        status.moveConnected = true
        status.linked = true
        status.hostName = "Air"
        status.hosts = ["Air", "Studio"]
        status.liveKey = LiveKey(root: 2, mask: 0b0101_1010_1101)
        status.tuning = engine.tuning
        status.colors = Dictionary(uniqueKeysWithValues: Pad.all.map { ($0, engine.color(of: $0)) })
        model.status = status
        model.configuration.role = .controller
        XCTAssertTrue(model.followsLive)
        XCTAssertTrue(model.isReady)
        XCTAssertEqual(model.title, "D Minor")
        try snapshot(PanelView(model: model), "controller")

        model.configuration.role = .host
        model.status.moveConnected = false
        XCTAssertTrue(model.isReady)
        try snapshot(PanelView(model: model), "host")
    }

    private func snapshot(_ view: some View, _ name: String) throws {
        let host = NSHostingView(rootView: view.background(Color(nsColor: .windowBackgroundColor)))
        let window = NSWindow(contentRect: .zero, styleMask: .borderless, backing: .buffered, defer: false)
        window.contentView = host
        window.setContentSize(host.fittingSize)
        host.layoutSubtreeIfNeeded()
        XCTAssertEqual(host.fittingSize.width, 320)
        XCTAssertGreaterThan(host.fittingSize.height, 200)
        guard let folder = ProcessInfo.processInfo.environment["PADLIGHT_SNAPSHOTS"] else { return }
        RunLoop.current.run(until: Date().addingTimeInterval(0.2))
        let bitmap = try XCTUnwrap(host.bitmapImageRepForCachingDisplay(in: host.bounds))
        host.cacheDisplay(in: host.bounds, to: bitmap)
        try XCTUnwrap(bitmap.representation(using: .png, properties: [:])).write(to: URL(fileURLWithPath: folder).appendingPathComponent("\(name).png"))
    }
}
