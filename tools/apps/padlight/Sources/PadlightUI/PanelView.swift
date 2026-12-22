import AppKit
import PadlightCore
import PadlightMIDI
import SwiftUI

public struct PanelView: View {
    @ObservedObject var model: AppModel

    public init(model: AppModel) { self.model = model }

    private var status: Status { model.status }

    public var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            header
            PadGrid(status: status)
            VStack(alignment: .leading, spacing: 8) {
                Toggle("Follow Live's key", isOn: $model.configuration.followLive)
                if !model.keyStatus.isEmpty { note(model.keyStatus) }
                HStack {
                    Picker("Key", selection: key) {
                        ForEach(noteNames.indices, id: \.self) { Text(noteNames[$0]).tag($0) }
                    }
                    .frame(width: 70)
                    Picker("Scale", selection: scale) {
                        ForEach(Scale.all) { Text($0.name).tag($0.id) }
                    }
                }
                .labelsHidden()
                .disabled(model.followsLive)
            }
            VStack(alignment: .leading, spacing: 8) {
                row("Layout") {
                    Picker("Layout", selection: $model.configuration.tuning.layout) {
                        ForEach(Layout.allCases) { Text($0.name).tag($0) }
                    }
                }
                if model.configuration.tuning.layout == .chromatic {
                    row("Bottom-left pad") {
                        Picker("Bottom-left pad", selection: $model.configuration.tuning.base) {
                            ForEach(noteNames.indices, id: \.self) { Text(noteNames[$0]).tag($0) }
                        }
                    }
                }
                row("Send notes to") {
                    Picker("Send notes to", selection: $model.configuration.destination) {
                        Text("Live on this Mac").tag(String?.none)
                        ForEach(status.destinations, id: \.self) { Text($0).tag(String?.some($0)) }
                        if let name = model.configuration.destination, !status.destinations.contains(name) {
                            Text("\(name) (not connected)").tag(String?.some(name))
                        }
                    }
                }
                if model.configuration.destination == nil { note("In Live's MIDI settings, turn on Track for the Padlight input.") }
                if !status.destinationConnected { note("That output isn't connected, so notes aren't being sent.") }
            }
            VStack(alignment: .leading, spacing: 8) {
                Toggle("Light the pads", isOn: $model.configuration.lights)
                Toggle("Open at login", isOn: Binding(get: { model.opensAtLogin }, set: model.setOpensAtLogin))
            }
            if let problem = model.problem { Text(problem).font(.caption).foregroundStyle(.red).fixedSize(horizontal: false, vertical: true) }
            Divider()
            HStack {
                Button("Audio MIDI Setup…") {
                    NSWorkspace.shared.open(URL(fileURLWithPath: "/System/Applications/Utilities/Audio MIDI Setup.app"))
                }
                Spacer()
                Button("Quit") { NSApp.terminate(nil) }.keyboardShortcut("q")
            }
        }
        .toggleStyle(.checkbox)
        .padding(16)
        .frame(width: 320)
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 4) {
            HStack {
                Text(status.moveConnected ? "\(noteNames[status.tuning.key]) \(status.tuning.scale.name)" : "Move not found")
                    .font(.title2.weight(.semibold))
                Spacer()
                if status.octave != 0 { Text("Octave \(status.octave > 0 ? "+" : "−")\(abs(status.octave))").foregroundStyle(.secondary) }
            }
            note(
                status.moveConnected
                    ? "Hold Shift on Move to sustain. The arrows change octave."
                    : "Connect Move with USB-C. On Move, hold Shift, press Step 2, select Control Live, then press the wheel."
            )
        }
    }

    // While Live sets the key, the pickers show Live's.
    private var key: Binding<Int> {
        Binding(get: { model.followsLive ? status.tuning.key : model.configuration.tuning.key }, set: { model.configuration.tuning.key = $0 })
    }

    private var scale: Binding<String> {
        Binding(get: { model.followsLive ? status.tuning.scaleID : model.configuration.tuning.scaleID }, set: { model.configuration.tuning.scaleID = $0 })
    }

    private func note(_ text: String) -> some View {
        Text(text).font(.caption).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
    }

    private func row(_ label: String, @ViewBuilder _ control: () -> some View) -> some View {
        HStack {
            Text(label)
            Spacer()
            control().labelsHidden().fixedSize()
        }
    }
}

/// Move's pads as they are lit.
struct PadGrid: View {
    let status: Status

    var body: some View {
        Grid(horizontalSpacing: 4, verticalSpacing: 4) {
            ForEach((0..<Pad.rows).reversed(), id: \.self) { row in
                GridRow {
                    ForEach(0..<Pad.columns, id: \.self) { column in
                        let pad = Pad(column: column, row: row)
                        let color = status.colors[pad] ?? .off
                        RoundedRectangle(cornerRadius: 5)
                            .fill(color.fill)
                            .frame(height: 30)
                            .overlay {
                                if let note = status.tuning.note(for: pad, octave: status.octave) {
                                    Text(noteNames[note % 12]).font(.system(size: 10, weight: .medium)).foregroundStyle(color.text)
                                }
                            }
                    }
                }
            }
        }
        .padding(8)
        .background(RoundedRectangle(cornerRadius: 10).fill(Color(white: 0.09)))
        .opacity(status.moveConnected ? 1 : 0.5)
        .accessibilityElement()
        .accessibilityLabel("Move's pads in \(noteNames[status.tuning.key]) \(status.tuning.scale.name)")
    }
}

extension PadColor {
    var fill: Color {
        switch self {
        case .off: return Color(white: 0.15)
        case .dim: return Color(white: 0.34)
        case .cyan: return Color(red: 0.2, green: 0.87, blue: 0.9)
        case .green: return Color(red: 0.25, green: 0.85, blue: 0.4)
        case .greenDim: return Color(red: 0.12, green: 0.4, blue: 0.2)
        case .red: return Color(red: 0.95, green: 0.3, blue: 0.3)
        case .redDim: return Color(red: 0.45, green: 0.15, blue: 0.15)
        }
    }

    var text: Color {
        switch self {
        case .off: return Color(white: 0.5)
        case .dim, .greenDim, .red, .redDim: return .white
        case .cyan, .green: return .black
        }
    }
}
