import AppKit
import IndigoCore
import SwiftUI
import XCTest
@testable import IndigoMIDI
@testable import IndigoUI
import IndigoUpdate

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

    func testAsksWhatThisMacHasOnce() throws {
        let first = try model()
        XCTAssertEqual(first.step, .chooseRole)
        // The same as the default, and still an answer.
        first.choose(.both)
        XCTAssertEqual(first.step, .connectMove)
        let second = AppModel(defaults: try XCTUnwrap(UserDefaults(suiteName: "PanelTests")))
        XCTAssertTrue(second.hasChosenRole)
    }

    func testShowsTheNextMissingStep() throws {
        let model = try model()
        model.choose(.host)
        XCTAssertEqual(model.step, .openOnTheOtherMac)
        model.status.linked = true
        XCTAssertEqual(model.step, .setUpLive)
        model.status.liveKey = LiveKey(root: 2, mask: 0b0101_1010_1101)
        XCTAssertNil(model.step)

        // The Mac with Move can't set up Live, so it doesn't ask.
        model.choose(.controller)
        model.status.liveKey = nil
        model.status.moveConnected = true
        XCTAssertNil(model.step)
        XCTAssertEqual(model.connections.map(\.isOn), [true, true, false])

        // Without following Live, its key isn't missing.
        model.choose(.both)
        XCTAssertEqual(model.step, .setUpLive)
        model.configuration.followLive = false
        XCTAssertNil(model.step)
    }

    /// Lays the panel out in each state. With INDIGO_SNAPSHOTS set to a folder, it also writes pictures there.
    func testPanelLaysOut() throws {
        let model = try model()
        try snapshot(PanelView(model: model), "1-choose")
        model.choose(.both)
        try snapshot(PanelView(model: model), "2-both-not-found")
        XCTAssertFalse(model.isReady)

        var engine = Engine(tuning: Tuning(key: 2, scaleID: "minor"))
        _ = engine.receive(Message(0x90, 73, 100))
        var status = Status()
        status.moveConnected = true
        status.linked = true
        status.hostName = "Air"
        status.hosts = ["Air", "Studio"]
        status.tuning = engine.tuning
        status.colors = Dictionary(uniqueKeysWithValues: Pad.all.map { ($0, engine.color(of: $0)) })
        model.status = status
        try snapshot(PanelView(model: model), "3-set-up-live")

        model.status.liveKey = LiveKey(root: 2, mask: 0b0101_1010_1101)
        model.choose(.controller)
        XCTAssertTrue(model.followsLive)
        XCTAssertTrue(model.isReady)
        XCTAssertEqual(model.title, "D Minor")
        try snapshot(PanelView(model: model), "4-controller")
        model.configuration.followLive = false
        try snapshot(PanelView(model: model), "5-controller-own-key")

        model.choose(.host)
        model.status.moveConnected = false
        XCTAssertTrue(model.isReady)
        try snapshot(PanelView(model: model), "6-host")

        let page = try XCTUnwrap(URL(string: "https://example.com"))
        let release = Release(version: try XCTUnwrap(Version("9.0.0")), download: page, page: page)
        for (name, state) in [("7-update", Updater.State.available(release)), ("8-update-failed", .failed("The download failed. Try again later.", release))] {
            let updating = AppModel(defaults: try XCTUnwrap(UserDefaults(suiteName: "PanelTests")), updater: Updater(state: state))
            updating.status = model.status
            try snapshot(PanelView(model: updating), name)
        }
    }

    private func snapshot(_ view: some View, _ name: String) throws {
        let host = NSHostingView(rootView: view.background(Color(nsColor: .windowBackgroundColor)))
        let window = NSWindow(contentRect: .zero, styleMask: .borderless, backing: .buffered, defer: false)
        window.contentView = host
        window.setContentSize(host.fittingSize)
        host.layoutSubtreeIfNeeded()
        XCTAssertEqual(host.fittingSize.width, 320)
        XCTAssertGreaterThan(host.fittingSize.height, 60)
        guard let folder = ProcessInfo.processInfo.environment["INDIGO_SNAPSHOTS"] else { return }
        RunLoop.current.run(until: Date().addingTimeInterval(0.2))
        let bitmap = try XCTUnwrap(host.bitmapImageRepForCachingDisplay(in: host.bounds))
        host.cacheDisplay(in: host.bounds, to: bitmap)
        try XCTUnwrap(bitmap.representation(using: .png, properties: [:])).write(to: URL(fileURLWithPath: folder).appendingPathComponent("\(name).png"))
    }
}
