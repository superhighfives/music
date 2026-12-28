import AppKit
import IndigoCore
import IndigoMIDI
import IndigoUpdate
import SwiftUI

/// The key and the pads, with the few settings you change while playing. What you set once is in the menu, and
/// setup steps show only while something is missing.
public struct PanelView: View {
    @ObservedObject var model: AppModel
    @State private var showsLiveSetup = false

    public init(model: AppModel) { self.model = model }

    private var status: Status { model.status }

    public var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            header
            if let step = model.step ?? (showsLiveSetup && model.role.hasLive ? .setUpLive : nil) {
                StepCard(model: model, step: step, onDone: model.step == nil ? { showsLiveSetup = false } : nil)
            }
            if model.role.hasMove, model.hasChosenRole {
                PadGrid(status: status)
                settings
            }
            ForEach([status.problem, model.problem].compactMap { $0 }, id: \.self) { problem in
                Label(problem, systemImage: "exclamationmark.triangle.fill")
                    .font(.callout)
                    .foregroundStyle(.red)
                    .fixedSize(horizontal: false, vertical: true)
            }
            UpdateBar(updater: model.updater)
            footer
        }
        .tint(.accent)
        .padding(14)
        .frame(width: 320)
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 4) {
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                Text(model.title).font(.title2.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.8)
                if status.octave != 0 {
                    Text("Octave \(status.octave > 0 ? "+" : "−")\(abs(status.octave))").font(.callout).foregroundStyle(.secondary)
                }
                Spacer()
                PanelMenu(model: model, showsLiveSetup: $showsLiveSetup)
            }
            if model.hasChosenRole {
                HStack(spacing: 12) {
                    ForEach(model.connections) { connection in
                        HStack(spacing: 5) {
                            Circle()
                                .fill(connection.isOn ? Color.green : Color.secondary.opacity(0.35))
                                .frame(width: 7, height: 7)
                            Text(connection.name).lineLimit(1)
                        }
                        .accessibilityElement()
                        .accessibilityLabel("\(connection.name), \(connection.isOn ? "connected" : "not connected")")
                    }
                }
                .font(.callout)
                .foregroundStyle(.secondary)
            }
            if model.isClosestScale {
                Text("The closest to Live's scale").font(.callout).foregroundStyle(.secondary)
            }
        }
    }

    private var footer: some View {
        HStack {
            if let version = model.updater.current {
                Text("Indigo \(version.description)").font(.callout).foregroundStyle(.secondary)
            }
            Spacer()
            Button("Quit") { NSApp.terminate(nil) }.keyboardShortcut("q")
        }
    }

    private var settings: some View {
        VStack(spacing: 0) {
            row("Follow Live's key") {
                Toggle("Follow Live's key", isOn: $model.configuration.followLive).toggleStyle(.switch).controlSize(.mini)
            }
            if !model.followsLive {
                Divider()
                row("Key") {
                    HStack(spacing: 6) {
                        notePicker("Key", $model.configuration.tuning.key)
                        Picker("Scale", selection: $model.configuration.tuning.scaleID) {
                            ForEach(Scale.all) { Text($0.name).tag($0.id) }
                        }
                        .frame(maxWidth: 150)
                    }
                }
            }
            Divider()
            row("Layout") {
                Picker("Layout", selection: $model.configuration.tuning.layout) {
                    ForEach(Layout.allCases) { Text($0.name).tag($0) }
                }
                .fixedSize()
            }
            if model.configuration.tuning.layout == .chromatic {
                Divider()
                row("First pad") {
                    notePicker("First pad", $model.configuration.tuning.base).help("The note on the bottom-left pad")
                }
            }
        }
        .padding(.horizontal, 10)
        .card()
    }

    private func notePicker(_ label: String, _ note: Binding<Int>) -> some View {
        Picker(label, selection: note) {
            ForEach(noteNames.indices, id: \.self) { Text(noteNames[$0]).tag($0) }
        }
        .fixedSize()
    }

    private func row(_ label: String, @ViewBuilder _ control: () -> some View) -> some View {
        HStack {
            Text(label)
            Spacer(minLength: 8)
            control().labelsHidden()
        }
        .frame(minHeight: 34)
    }
}

/// What you set once.
private struct PanelMenu: View {
    @ObservedObject var model: AppModel
    @Binding var showsLiveSetup: Bool

    var body: some View {
        Menu {
            Picker("This Mac Has", selection: Binding(get: { model.role }, set: model.choose)) {
                ForEach(Role.allCases, id: \.self) { Text($0.name).tag($0) }
            }
            .pickerStyle(.menu)
            if model.role == .controller, model.status.hosts.count > 1 || model.configuration.host != nil { hostPicker }
            if model.role.hasMove { Toggle("Light the Pads", isOn: $model.configuration.lights) }
            Toggle("Open at Login", isOn: Binding(get: { model.opensAtLogin }, set: model.setOpensAtLogin))
            Divider()
            if model.role.hasLive { Button("Set Up Live") { showsLiveSetup = true } }
            Button("Check for Updates") { Task { await model.updater.check() } }
        } label: {
            Image(systemName: "gearshape").accessibilityLabel("Settings")
        }
        .menuStyle(.borderlessButton)
        .menuIndicator(.hidden)
        .fixedSize()
    }

    private var hostPicker: some View {
        Picker("Play Live On", selection: $model.configuration.host) {
            Text("The First Mac Found").tag(String?.none)
            ForEach(model.status.hosts, id: \.self) { Text($0).tag(String?.some($0)) }
            if let host = model.configuration.host, !model.status.hosts.contains(host) {
                Text("\(host) (Not Found)").tag(String?.some(host))
            }
        }
        .pickerStyle(.menu)
    }
}

/// One thing to do, while something is missing.
private struct StepCard: View {
    @ObservedObject var model: AppModel
    let step: AppModel.Step
    /// Closes the card, when it was opened from the menu.
    let onDone: (() -> Void)?

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(title).font(.headline)
            ForEach(Array(lines.enumerated()), id: \.offset) { number, line in
                HStack(alignment: .firstTextBaseline, spacing: 6) {
                    if lines.count > 1 { Text("\(number + 1).").monospacedDigit() }
                    Text(line).fixedSize(horizontal: false, vertical: true)
                }
                .font(.callout)
                .foregroundStyle(.secondary)
            }
            switch step {
            case .chooseRole:
                HStack(spacing: 8) {
                    ForEach(Role.allCases, id: \.self) { role in
                        Button { model.choose(role) } label: { Text(role.name).frame(maxWidth: .infinity) }
                    }
                }
                .controlSize(.large)
            case .setUpLive:
                HStack {
                    Button("Show the Device") { model.showDevice() }.disabled(model.device == nil)
                    if let onDone {
                        Spacer()
                        Button("Done", action: onDone)
                    }
                }
            case .connectMove, .openOnTheOtherMac:
                EmptyView()
            }
        }
        .padding(12)
        .frame(maxWidth: .infinity, alignment: .leading)
        .card()
    }

    private var title: String {
        switch step {
        case .chooseRole: return "What's on this Mac?"
        case .connectMove: return "Connect Move"
        case .openOnTheOtherMac: return model.role == .host ? "Open Indigo on the Mac with Move" : "Open Indigo on the Mac with Live"
        case .setUpLive: return "Set up Live"
        }
    }

    private var lines: [AttributedString] {
        let text: [String]
        switch step {
        case .chooseRole:
            text = ["Move and Live can be on two Macs. Run Indigo on both, and they find each other."]
        case .connectMove:
            text = ["Plug Move into this Mac with USB-C.", "On Move, hold **Shift** and press **Step 2**.", "Select **Control Live**, then press the wheel."]
        case .openOnTheOtherMac:
            text = ["Choose **\(model.role == .host ? "Move" : "Live")** there. Both Macs must be on the same network."]
        case .setUpLive:
            text = ["In **Settings > Link, Tempo & MIDI**, turn on **Track** for the **Indigo** input."]
                + (model.role == .both ? ["Turn off Move there, so notes don't play twice."] : [])
                + ["Drop the Indigo device on any MIDI track.", "Turn on **Scale** in Live's control bar."]
        }
        return text.map { (try? AttributedString(markdown: $0)) ?? AttributedString($0) }
    }
}

/// A new version, along the bottom. Nothing shows when there is none.
private struct UpdateBar: View {
    @ObservedObject var updater: Updater

    var body: some View {
        switch updater.state {
        case .idle:
            EmptyView()
        case .checking:
            bar { ProgressView().controlSize(.small); Text("Checking for updates") }
        case .upToDate:
            bar { Text("Indigo is up to date"); Spacer(); Button("OK", action: updater.dismiss) }
        case .available(let release):
            bar {
                Text("Indigo \(release.version.description)")
                Link("What's new", destination: release.page).font(.callout)
                Spacer()
                Button("Update") { Task { await updater.install(release) } }
                    .buttonStyle(.borderedProminent)
                    .help("Installs it and opens Indigo again")
            }
        case .installing(let release):
            bar { ProgressView().controlSize(.small); Text("Updating to \(release.version.description)") }
        case .failed(let reason, let release):
            VStack(alignment: .leading, spacing: 8) {
                Text(reason).font(.callout).fixedSize(horizontal: false, vertical: true)
                HStack {
                    if let release { Link("Download it", destination: release.page) }
                    Spacer()
                    Button("OK", action: updater.dismiss)
                }
            }
            .padding(10)
            .card()
        }
    }

    private func bar(@ViewBuilder _ content: () -> some View) -> some View {
        HStack(spacing: 8, content: content)
            .padding(.horizontal, 10)
            .frame(maxWidth: .infinity, minHeight: 38, alignment: .leading)
            .card()
    }
}

extension Role {
    var name: String {
        switch self {
        case .controller: return "Move"
        case .host: return "Live"
        case .both: return "Both"
        }
    }
}

extension View {
    /// The quiet box behind a group of settings, a step or an update.
    fileprivate func card() -> some View {
        background(RoundedRectangle(cornerRadius: 10).fill(Color.primary.opacity(0.06)))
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
        .help("On Move, Shift sustains while you hold it, and the arrows change octave.")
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
