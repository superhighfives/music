/// A three-byte MIDI 1.0 message.
public struct Message: Equatable, Sendable {
    public let status: UInt8
    public let data1: UInt8
    public let data2: UInt8

    public init(_ status: UInt8, _ data1: UInt8, _ data2: UInt8) {
        self.status = status
        self.data1 = data1
        self.data2 = data2
    }

    public var kind: UInt8 { status & 0xF0 }

    /// As a Universal MIDI Packet word, which Core MIDI sends and receives.
    public var word: UInt32 { 0x2000_0000 | UInt32(status) << 16 | UInt32(data1) << 8 | UInt32(data2) }

    public init?(word: UInt32) {
        guard word >> 28 == 2 else { return nil }
        self.init(UInt8(word >> 16 & 0xFF), UInt8(word >> 8 & 0x7F), UInt8(word & 0x7F))
    }

    public static let sustainController: UInt8 = 64

    static func noteOn(_ note: Int, _ velocity: UInt8) -> Message { Message(0x90, UInt8(note), max(1, velocity)) }
    static func noteOff(_ note: Int) -> Message { Message(0x80, UInt8(note), 0) }
    static func sustain(_ on: Bool) -> Message { Message(0xB0, sustainController, on ? 127 : 0) }
}
