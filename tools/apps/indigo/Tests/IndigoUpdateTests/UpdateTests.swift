import XCTest
@testable import IndigoUpdate

final class UpdateTests: XCTestCase {
    private var folder = URL(fileURLWithPath: "/")

    override func setUpWithError() throws {
        folder = FileManager.default.temporaryDirectory.appendingPathComponent("IndigoUpdateTests-\(UUID().uuidString)")
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
    }

    override func tearDown() { try? FileManager.default.removeItem(at: folder) }

    func testVersions() throws {
        XCTAssertLessThan(try XCTUnwrap(Version("0.1.9")), try XCTUnwrap(Version("0.1.10")))
        XCTAssertLessThan(try XCTUnwrap(Version("0.9.9")), try XCTUnwrap(Version("1.0.0")))
        for bad in ["", "1.0", "1.0.0.0", "1.0.0-beta1", "1..0", "-1.0.0"] { XCTAssertNil(Version(bad), bad) }
    }

    func testFindsTheNewestIndigoInTheReposReleases() throws {
        func item(_ tag: String, _ file: String, draft: Bool = false, prerelease: Bool = false) -> String {
            """
            {"tag_name":"\(tag)","draft":\(draft),"prerelease":\(prerelease),"html_url":"https://example.com/\(tag)",
             "assets":[{"name":"\(file)","browser_download_url":"https://example.com/\(file)"}]}
            """
        }
        let list = [
            item("amber-9.0.0", "Amber-9.0.0.dmg"), item("indigo-0.1.9", "Indigo-0.1.9.dmg"), item("indigo-0.1.10", "Indigo-0.1.10.dmg"),
            item("indigo-0.3.0", "Indigo-0.3.0.dmg", draft: true), item("indigo-0.2.0", "Indigo-0.2.0.dmg", prerelease: true),
            item("indigo-0.4.0", "notes.txt"),
        ]
        let newest = try Release.newest(in: Data("[\(list.joined(separator: ","))]".utf8))
        XCTAssertEqual(newest?.version.description, "0.1.10")
        XCTAssertNil(try Release.newest(in: Data("[]".utf8)))
        XCTAssertThrowsError(try Release.newest(in: Data(#"{"message":"rate limit"}"#.utf8)))
    }

    /// An app at `version`, signed ad hoc, as anyone can.
    private func fakeApp(in place: URL, version: String) throws -> URL {
        let app = place.appendingPathComponent("Indigo.app")
        let programs = app.appendingPathComponent("Contents/MacOS")
        try FileManager.default.createDirectory(at: programs, withIntermediateDirectories: true)
        try FileManager.default.copyItem(atPath: "/usr/bin/true", toPath: programs.appendingPathComponent("Indigo").path)
        let info = ["CFBundleIdentifier": "com.superhighfives.Indigo", "CFBundleExecutable": "Indigo", "CFBundlePackageType": "APPL", "CFBundleShortVersionString": version]
        try (info as NSDictionary).write(to: app.appendingPathComponent("Contents/Info.plist"))
        try tool("/usr/bin/codesign", "--force", "--sign", "-", app.path)
        return app
    }

    private func tool(_ path: String, _ arguments: String...) throws {
        let process = try Process.run(URL(fileURLWithPath: path), arguments: arguments)
        process.waitUntilExit()
        XCTAssertEqual(process.terminationStatus, 0, path)
    }

    private func version(of app: URL) -> String? {
        NSDictionary(contentsOf: app.appendingPathComponent("Contents/Info.plist"))?["CFBundleShortVersionString"] as? String
    }

    func testRefusesAnAppFromAnyoneElse() throws {
        let image = folder.appendingPathComponent("image")
        _ = try fakeApp(in: image, version: "9.0.0")
        let dmg = folder.appendingPathComponent("Indigo-9.0.0.dmg")
        try tool("/usr/bin/hdiutil", "create", "-srcfolder", image.path, "-format", "UDZO", "-quiet", dmg.path)
        let installed = try fakeApp(in: folder.appendingPathComponent("Applications"), version: "0.1.0")

        XCTAssertThrowsError(try Installer.install(dmg, version: XCTUnwrap(Version("9.0.0")), over: installed)) {
            XCTAssertEqual($0 as? UpdateError, UpdateError("The download isn't a signed copy of Indigo, so it wasn't installed."))
        }
        XCTAssertEqual(version(of: installed), "0.1.0")
    }

    /// Installs a real release over an older app. It skips without a network.
    func testInstallsARealRelease() async throws {
        let url = try XCTUnwrap(URL(string: "https://github.com/superhighfives/music/releases/download/indigo-0.1.3/Indigo-0.1.3.dmg"))
        let dmg = folder.appendingPathComponent("Indigo-0.1.3.dmg")
        do {
            let (file, _) = try await URLSession.shared.download(from: url)
            try FileManager.default.moveItem(at: file, to: dmg)
        } catch { throw XCTSkip("No download: \(error.localizedDescription)") }
        let installed = try fakeApp(in: folder.appendingPathComponent("Applications"), version: "0.1.0")

        // A real Indigo, but not the version that was asked for.
        XCTAssertThrowsError(try Installer.install(dmg, version: XCTUnwrap(Version("0.1.4")), over: installed))
        XCTAssertEqual(version(of: installed), "0.1.0")

        try Installer.install(dmg, version: XCTUnwrap(Version("0.1.3")), over: installed)
        XCTAssertEqual(version(of: installed), "0.1.3")
        try Installer.verify(installed)
    }
}
