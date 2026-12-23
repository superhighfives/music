// swift-tools-version: 5.10
import PackageDescription

let package = Package(
    name: "Indigo",
    platforms: [.macOS(.v13)],
    targets: [
        // Notes, scales, pads and lights. No Apple frameworks beyond Foundation.
        .target(name: "IndigoCore"),
        // Move, Live, the Indigo device and the other Mac.
        .target(name: "IndigoMIDI", dependencies: ["IndigoCore"]),
        // New versions, from the repo's GitHub releases.
        .target(name: "IndigoUpdate"),
        .target(name: "IndigoUI", dependencies: ["IndigoCore", "IndigoMIDI", "IndigoUpdate"]),
        .executableTarget(name: "Indigo", dependencies: ["IndigoUI"]),
        .testTarget(name: "IndigoCoreTests", dependencies: ["IndigoCore"]),
        .testTarget(name: "IndigoMIDITests", dependencies: ["IndigoMIDI"]),
        .testTarget(name: "IndigoUpdateTests", dependencies: ["IndigoUpdate"]),
        .testTarget(name: "IndigoUITests", dependencies: ["IndigoUI"]),
    ]
)
