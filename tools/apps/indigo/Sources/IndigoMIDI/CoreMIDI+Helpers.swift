import CoreMIDI
import IndigoCore

struct MIDIError: Error { let status: OSStatus }

func check(_ status: OSStatus) throws {
    if status != noErr { throw MIDIError(status: status) }
}

extension MIDIEndpointRef {
    static var sources: [MIDIEndpointRef] { (0..<MIDIGetNumberOfSources()).map(MIDIGetSource).filter(\.isOnline) }
    static var destinations: [MIDIEndpointRef] { (0..<MIDIGetNumberOfDestinations()).map(MIDIGetDestination).filter(\.isOnline) }

    private var isOnline: Bool {
        var offline: Int32 = 0
        MIDIObjectGetIntegerProperty(self, kMIDIPropertyOffline, &offline)
        return self != 0 && offline == 0
    }

    var displayName: String {
        var name: Unmanaged<CFString>?
        guard MIDIObjectGetStringProperty(self, kMIDIPropertyDisplayName, &name) == noErr else { return "" }
        return name?.takeRetainedValue() as String? ?? ""
    }

    var isMove: Bool { displayName.hasPrefix("Ableton Move") }
    /// The port that carries pads and lights. Move also has User, External and Standalone ports.
    var isMoveLivePort: Bool { isMove && displayName.contains("Live Port") }
}

/// Calls `body` for each MIDI 1.0 message in a list from Core MIDI.
func forEachMessage(in list: UnsafePointer<MIDIEventList>, _ body: (Message) -> Void) {
    let wordsOffset = MemoryLayout<MIDIEventPacket>.offset(of: \MIDIEventPacket.words)!
    for packet in list.unsafeSequence() {
        let words = UnsafeRawPointer(packet).advanced(by: wordsOffset).assumingMemoryBound(to: UInt32.self)
        let count = Int(packet.pointee.wordCount)
        var i = 0
        while i < count {
            if let message = Message(word: words[i]) { body(message) }
            // The first four bits give a packet's length in words.
            switch words[i] >> 28 {
            case 0, 1, 2, 6, 7: i += 1
            case 3, 4, 8, 9, 10: i += 2
            case 11, 12: i += 3
            default: i += 4
            }
        }
    }
}

/// Puts messages in lists of up to 64, the most that fits a MIDIEventList, and gives each to `send`.
/// They are stamped with the time now. Core MIDI takes 0 for now too, but Live 12.4.25b4 drops notes stamped 0.
func withEventLists(_ messages: [Message], _ send: (UnsafePointer<MIDIEventList>) -> Void) {
    for start in stride(from: 0, to: messages.count, by: 64) {
        let words = messages[start..<min(start + 64, messages.count)].map(\.word)
        var list = MIDIEventList()
        let packet = MIDIEventListInit(&list, ._1_0)
        _ = MIDIEventListAdd(&list, MemoryLayout<MIDIEventList>.size, packet, mach_absolute_time(), words.count, words)
        send(&list)
    }
}
