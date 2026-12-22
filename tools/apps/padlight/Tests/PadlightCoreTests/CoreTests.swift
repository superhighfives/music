import XCTest
@testable import PadlightCore

final class CoreTests: XCTestCase {
    private func pad(_ column: Int, _ row: Int) -> Pad { Pad(column: column, row: row) }
    private func down(_ pad: Pad, _ velocity: UInt8 = 100) -> Message { Message(0x90, pad.number, velocity) }
    private func up(_ pad: Pad) -> Message { Message(0x80, pad.number, 0) }

    // The notes padGrid in tools/music/music.ts gives.
    func testLayouts() {
        XCTAssertEqual(Tuning().note(for: pad(0, 0)), 57)
        XCTAssertEqual(Tuning().note(for: pad(7, 3)), 79)
        let fourths = Tuning(layout: .inKey4ths, key: 2, scaleID: "minor")
        XCTAssertEqual((0..<8).map { fourths.note(for: pad($0, 0)) }, [50, 52, 53, 55, 57, 58, 60, 62])
        XCTAssertEqual(fourths.note(for: pad(0, 1)), 55)
        XCTAssertEqual(Tuning(layout: .inKeyOctaves, key: 2, scaleID: "minor").note(for: pad(0, 1)), 62)
        // A pentatonic scale's fourth is its third degree.
        XCTAssertEqual(Tuning(layout: .inKey4ths, scaleID: "minor-pentatonic").note(for: pad(0, 1)), 53)
    }

    func testPadNumbers() {
        XCTAssertEqual(Pad.all.map(\.number), Array(68...99))
        for pad in Pad.all { XCTAssertEqual(Pad(number: pad.number), pad) }
        XCTAssertNil(Pad(number: 67))
        XCTAssertNil(Pad(number: 100))
    }

    func testPlaysAndLetsGo() {
        var engine = Engine()
        XCTAssertEqual(engine.receive(down(pad(0, 0), 90)), [Message(0x90, 57, 90)])
        XCTAssertEqual(engine.receive(Message(0xA0, pad(0, 0).number, 40)), [Message(0xA0, 57, 40)])
        // A note-on with velocity 0 is a note-off.
        XCTAssertEqual(engine.receive(down(pad(0, 0), 0)), [Message(0x80, 57, 0)])
        XCTAssertEqual(engine.receive(up(pad(0, 0))), [])
    }

    func testTwoPadsWithTheSameNote() {
        var engine = Engine()
        // In Chromatic, five columns right is one row up.
        _ = engine.receive(down(pad(5, 0)))
        XCTAssertEqual(engine.receive(down(pad(0, 1))), [Message(0x80, 62, 0), Message(0x90, 62, 100)])
        XCTAssertEqual(engine.receive(up(pad(5, 0))), [])
        XCTAssertEqual(engine.receive(up(pad(0, 1))), [Message(0x80, 62, 0)])
    }

    func testANoteEndsAsItStartedWhenTheKeyOrOctaveChanges() {
        var engine = Engine(tuning: Tuning(layout: .inKey4ths))
        _ = engine.receive(down(pad(0, 0)))
        engine.tuning.key = 5
        XCTAssertEqual(engine.receive(Message(0xB0, Engine.Button.right, 127)), [])
        XCTAssertEqual(engine.octave, 1)
        XCTAssertEqual(engine.receive(up(pad(0, 0))), [Message(0x80, 48, 0)])
        XCTAssertEqual(engine.receive(down(pad(0, 0))), [Message(0x90, 65, 100)])
    }

    func testOctavesStopAtTheEndsAndSkipNotesOutsideMIDI() {
        var engine = Engine(tuning: Tuning(layout: .inKeyOctaves, key: 11))
        for _ in 0..<9 { _ = engine.receive(Message(0xB0, Engine.Button.right, 127)) }
        XCTAssertEqual(engine.octave, 3)
        XCTAssertNil(engine.tuning.note(for: pad(7, 3), octave: 3))
        XCTAssertEqual(engine.receive(down(pad(7, 3))), [])
        XCTAssertEqual(engine.receive(up(pad(7, 3))), [])
        XCTAssertEqual(engine.color(of: pad(7, 3)), .off)
    }

    func testReleaseAll() {
        var engine = Engine()
        _ = engine.receive(down(pad(1, 0)))
        _ = engine.receive(down(pad(0, 0)))
        XCTAssertEqual(engine.receive(Message(0xB0, Engine.Button.shift, 127)), [Message(0xB0, 64, 127)])
        XCTAssertEqual(engine.releaseAll(), [Message(0x80, 57, 0), Message(0x80, 58, 0), Message(0xB0, 64, 0)])
        XCTAssertEqual(engine.releaseAll(), [])
    }

    func testLights() {
        // C major from A: A is in the scale, A♯ isn't, and C is the root.
        var engine = Engine()
        XCTAssertEqual([0, 1, 3].map { engine.color(of: pad($0, 0)) }, [.dim, .off, .cyan])
        _ = engine.receive(down(pad(5, 0)))
        _ = engine.receive(down(pad(1, 0)))
        XCTAssertEqual(engine.color(of: pad(5, 0)), .green)
        XCTAssertEqual(engine.color(of: pad(0, 1)), .greenDim)
        XCTAssertEqual(engine.color(of: pad(1, 0)), .red)
        XCTAssertEqual(engine.lights.count, Engine.lightsOff.count)
    }

    func testReadsTheLiveKeyDevice() {
        // D minor, as in tools/max/live-key/test.mjs, on channel 6 with a note in between.
        var reader = LiveKeyReader()
        XCTAssertNil(reader.read(Message(0xB5, 20, 2)))
        XCTAssertNil(reader.read(Message(0x90, 60, 100)))
        XCTAssertNil(reader.read(Message(0xB5, 21, 0b101101)))
        XCTAssertEqual(reader.read(Message(0xB5, 22, 0b010110)), LiveKey(key: 2, intervals: [0, 2, 3, 5, 7, 8, 10]))
        // Part of a key, and a root that no key has.
        XCTAssertNil(reader.read(Message(0xB5, 22, 0b010110)))
        for message in [Message(0xB0, 20, 64), Message(0xB0, 21, 0b101101), Message(0xB0, 22, 0b010110)] { XCTAssertNil(reader.read(message)) }
    }

    func testClosestScale() {
        for scale in Scale.all {
            let match = Scale.closest(to: scale.intervals)
            XCTAssertEqual(match.scale, scale)
            XCTAssertTrue(match.exact)
        }
        let match = Scale.closest(to: [0, 2, 4, 5, 7, 9, 10, 11])
        XCTAssertEqual(match.scale.id, "major")
        XCTAssertFalse(match.exact)
    }

    func testMessageWords() {
        let message = Message(0x91, 60, 127)
        XCTAssertEqual(message.word, 0x2091_3C7F)
        XCTAssertEqual(Message(word: message.word), message)
        XCTAssertNil(Message(word: 0x1000_0000))
    }
}
