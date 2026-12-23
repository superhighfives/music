/// Colors in Move's palette, from web/src/chords/lib/move.ts. They were measured on one Move.
public enum PadColor: UInt8, Sendable {
    case off = 0
    case indigo = 34
    case redDim = 66
    case greenDim = 86
    case dim = 124
    case green = 126
    case red = 127
}

/// Turns what you play on Move into notes, and works out the lights. It has no MIDI ports of its own.
public struct Engine: Sendable {
    /// Move's buttons, as control change numbers.
    public enum Button {
        public static let shift: UInt8 = 49
        public static let left: UInt8 = 62
        public static let right: UInt8 = 63
    }
    static let octaves = -3...3
    /// The brightness of a button that does something but isn't pressed.
    static let buttonDim: UInt8 = 2

    /// Changing the tuning keeps held notes: each ends as the note it started as.
    public var tuning: Tuning
    public private(set) var octave = 0
    public private(set) var held: Set<Pad> = []
    public private(set) var sustain = false
    private var sounding: [Pad: Int] = [:]

    public init(tuning: Tuning = Tuning()) { self.tuning = tuning }

    /// The messages to send for one message from Move.
    public mutating func receive(_ message: Message) -> [Message] {
        // Move sends its pads and buttons on channel 1. Messages on other channels may be the pad fades
        // that Indigo sends to Move, which must not play.
        guard message.status & 0x0F == 0 else { return [] }
        switch message.kind {
        case 0x90, 0x80:
            guard let pad = Pad(number: message.data1) else { return [] }
            return message.kind == 0x90 && message.data2 > 0 ? press(pad, velocity: message.data2) : release(pad)
        case 0xA0:
            // Pressure on a pad, as pressure on its note.
            guard let pad = Pad(number: message.data1), let note = sounding[pad] else { return [] }
            return [Message(0xA0, UInt8(note), message.data2)]
        case 0xB0:
            return button(message.data1, down: message.data2 == 127)
        default:
            return []
        }
    }

    private mutating func press(_ pad: Pad, velocity: UInt8) -> [Message] {
        var out = release(pad)
        held.insert(pad)
        guard let note = tuning.note(for: pad, octave: octave) else { return out }
        // Two pads can hold the same note. End it first, so the second press sounds.
        if sounding.values.contains(note) { out.append(.noteOff(note)) }
        sounding[pad] = note
        out.append(.noteOn(note, velocity))
        return out
    }

    private mutating func release(_ pad: Pad) -> [Message] {
        held.remove(pad)
        guard let note = sounding.removeValue(forKey: pad), !sounding.values.contains(note) else { return [] }
        return [.noteOff(note)]
    }

    private mutating func button(_ number: UInt8, down: Bool) -> [Message] {
        switch number {
        case Button.shift where sustain != down:
            sustain = down
            return [.sustain(down)]
        case Button.left where down: octave = max(Engine.octaves.lowerBound, octave - 1)
        case Button.right where down: octave = min(Engine.octaves.upperBound, octave + 1)
        default: break
        }
        return []
    }

    /// Lets go of everything, for when Move or the output goes away, or the app quits.
    public mutating func releaseAll() -> [Message] {
        var out = Set(sounding.values).sorted().map(Message.noteOff)
        if sustain { out.append(.sustain(false)) }
        sounding = [:]
        held = []
        sustain = false
        return out
    }

    /// The key's root is indigo and the scale is dim. A held pad is green in the scale and red outside it, and other
    /// pads with the same note are a darker green or red.
    public func color(of pad: Pad) -> PadColor {
        guard let note = tuning.note(for: pad, octave: octave) else { return .off }
        let right = tuning.contains(note: note)
        if held.contains(pad) { return right ? .green : .red }
        if sounding.values.contains(note) { return right ? .greenDim : .redDim }
        if mod(note - tuning.key, 12) == 0 { return .indigo }
        return right ? .dim : .off
    }

    /// A pad is playing while it is held or its note sounds. When that ends, its light fades back.
    public func isPlaying(_ pad: Pad) -> Bool {
        [.green, .red, .greenDim, .redDim].contains(color(of: pad))
    }

    /// Every light, as messages for Move. A note-on lights a pad, and a control change lights a button.
    public var lights: [Message] {
        Pad.all.map { Message(0x90, $0.number, color(of: $0).rawValue) } + [
            Message(0xB0, Button.shift, sustain ? 127 : Engine.buttonDim),
            Message(0xB0, Button.left, octave > Engine.octaves.lowerBound ? Engine.buttonDim : 0),
            Message(0xB0, Button.right, octave < Engine.octaves.upperBound ? Engine.buttonDim : 0),
        ]
    }

    public static let lightsOff: [Message] =
        Pad.all.map { Message(0x90, $0.number, 0) } + [Button.shift, Button.left, Button.right].map { Message(0xB0, $0, 0) }
}
