// swift-tools-version: 5.10
import PackageDescription

let package = Package(
    name: "Padlight",
    platforms: [.macOS(.v13)],
    targets: [
        // Notes, scales, pads and lights. No Apple frameworks beyond Foundation.
        .target(name: "PadlightCore"),
        // Move, Live, the Padlight device and the other Mac.
        .target(name: "PadlightMIDI", dependencies: ["PadlightCore"]),
        .target(name: "PadlightUI", dependencies: ["PadlightCore", "PadlightMIDI"]),
        .executableTarget(name: "Padlight", dependencies: ["PadlightUI"]),
        .testTarget(name: "PadlightCoreTests", dependencies: ["PadlightCore"]),
        .testTarget(name: "PadlightMIDITests", dependencies: ["PadlightMIDI"]),
        .testTarget(name: "PadlightUITests", dependencies: ["PadlightUI"]),
    ]
)
