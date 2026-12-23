import AppKit
import IndigoCore
import IndigoMIDI
import SwiftUI

public struct PanelView: View {
    @ObservedObject var model: AppModel

    public init(model: AppModel) { self.model = model }

    private var status: Status { model.status }

    public var body: some View {
        VStack(alignment: .leading, spacing: 14) {
            VStack(alignment: .leading, spacing: 6) {
                row("This Mac has") {
                    Picker("This Mac has", selection: $model.configuration.role) {
                        Text("Move").tag(Role.controller)
                        Text("Live").tag(Role.host)
                        Text("Both").tag(Role.both)
                    }
                    .pickerStyle(.segmented)
                }
                if !model.linkStatus.isEmpty { note(model.linkStatus) }
                if model.role == .controller, status.hosts.count > 1 || model.configuration.host != nil { hostPicker }
            }
            Divider()
            header
            if model.role.hasMove {
                PadGrid(status: status)
                keySection
                layoutSection
            } else {
                note(model.keyStatus)
            }
            if model.role.hasLive { liveSection }
            VStack(alignment: .leading, spacing: 8) {
                if model.role.hasMove { Toggle("Light the pads", isOn: $model.configuration.lights) }
                Toggle("Open at login", isOn: Binding(get: { model.opensAtLogin }, set: model.setOpensAtLogin))
            }
            ForEach([status.problem, model.problem].compactMap { $0 }, id: \.self) {
                Text($0).font(.caption).foregroundStyle(.red).fixedSize(horizontal: false, vertical: true)
            }
            Divider()
            HStack {
                Spacer()
                Button("Quit") { NSApp.terminate(nil) }.keyboardShortcut("q")
            }
        }
        .toggleStyle(.checkbox)
        .tint(.accent)
        .padding(16)
        .frame(width: 320)
    }

    private var hostPicker: some View {
        row("Play") {
            Picker("Play", selection: $model.configuration.host) {
                Text("The first one found").tag(String?.none)
                ForEach(status.hosts, id: \.self) { Text($0).tag(String?.some($0)) }
                if let host = model.configuration.host, !status.hosts.contains(host) {
                    Text("\(host) (not found)").tag(String?.some(host))
                }
            }
        }
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 4) {
            HStack {
                Text(model.title).font(.title2.weight(.semibold))
                Spacer()
                if status.octave != 0 { Text("Octave \(status.octave > 0 ? "+" : "−")\(abs(status.octave))").foregroundStyle(.secondary) }
            }
            if model.role.hasMove {
                note(
                    status.moveConnected
                        ? "Hold Shift on Move to sustain. The arrows change octave."
                        : "Connect Move with USB-C. On Move, hold Shift, press Step 2, select Control Live, then press the wheel."
                )
            }
        }
    }

    private var keySection: some View {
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
    }

    private var layoutSection: some View {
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
        }
    }

    private var liveSection: some View {
        VStack(alignment: .leading, spacing: 8) {
            note(
                "In Live's Link, Tempo & MIDI settings, turn on Track for the Indigo input."
                    + (model.role == .both ? " Turn off Move there, so notes don't play twice." : "")
            )
            Button("Show the Live device") { model.showDevice() }.disabled(model.device == nil)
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
        case .indigo: return .accent
        case .green: return Color(red: 0.25, green: 0.85, blue: 0.4)
        case .greenDim: return Color(red: 0.12, green: 0.4, blue: 0.2)
        case .red: return Color(red: 0.95, green: 0.3, blue: 0.3)
        case .redDim: return Color(red: 0.45, green: 0.15, blue: 0.15)
        }
    }

    var text: Color {
        switch self {
        case .off: return Color(white: 0.5)
        case .dim, .indigo, .greenDim, .red, .redDim: return .white
        case .green: return .black
        }
    }
}

extension Color {
    /// Indigo's own color, for the controls and the key's root. Move shows its nearest as PadColor.indigo.
    static let accent = Color(red: 0.39, green: 0.4, blue: 0.95)
}
