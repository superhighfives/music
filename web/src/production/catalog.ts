/*
 * The course's outline: themes in order, each with its lessons and the titles still to write, and the
 * recipes. A lesson's text is its MDX file, lessons/<theme>/<lesson>.mdx; a recipe's is recipes/<id>.mdx.
 *
 * To add a lesson: write its MDX file, add it to its theme's `lessons`, and remove it from `planned`.
 * Write in American English: color, center, neighbor.
 */

/** A Live set to download beside a lesson or recipe. */
export interface LiveSet {
  key: string
  tempo: number
  live: string
  note: string
}

export interface Lesson {
  id: string
  title: string
  /** A zipped Live project, with its audio, at /lessons/<theme>/<lesson>/<lesson>.zip. */
  set?: LiveSet
}

export interface Theme {
  id: string
  name: string
  blurb: string
  lessons: Lesson[]
  /** Lessons outlined but not written yet. */
  planned: string[]
  /** A theme with no lessons yet shows the in-this-key panel. */
  keyBox: boolean
}

export interface Recipe {
  id: string
  title: string
  artist: string
  track: string
  album: string
  summary: string
  /** A downloadable Live set at /recipes/<id>/<id>.als, shown beside the recipe. */
  set?: LiveSet
}

export const THEMES: Theme[] = [
  {
    "id": "midi",
    "name": "MIDI & audio",
    "blurb": "How music gets into the computer: what MIDI messages are made of, channels and MIDI 2.0, how sound becomes numbers, file formats, and why there’s a delay.",
    "lessons": [
      {
        "id": "what",
        "title": "What MIDI is"
      },
      {
        "id": "messages",
        "title": "Inside a MIDI message"
      },
      {
        "id": "channels",
        "title": "Channels, ports, MPE and MIDI 2.0"
      },
      {
        "id": "digital",
        "title": "How digital audio works"
      },
      {
        "id": "formats",
        "title": "Bit rate and file formats"
      },
      {
        "id": "latency",
        "title": "Buffers and latency"
      }
    ],
    "planned": [],
    "keyBox": false
  },
  {
    "id": "sound",
    "name": "Sound quality",
    "blurb": "Gain, listening, EQ, compression, saturation, space and loudness: the habits behind audio that sounds expensive.",
    "planned": [],
    "lessons": [
      {
        "id": "gain",
        "title": "Gain staging"
      },
      {
        "id": "listen",
        "title": "Listening and references"
      },
      {
        "id": "eq",
        "title": "EQ that clears space"
      },
      {
        "id": "comp",
        "title": "Compression"
      },
      {
        "id": "saturation",
        "title": "Saturation and harmonics"
      },
      {
        "id": "space",
        "title": "Space: reverb and delay"
      },
      {
        "id": "loudness",
        "title": "Loudness and the bounce"
      }
    ],
    "keyBox": false
  },
  {
    "id": "recording",
    "name": "Recording",
    "blurb": "Getting the best sound in: the Scarlett, the Tascam and the mics, gain at the source, the room, vocals, and Melodyne.",
    "lessons": [
      {
        "id": "chain",
        "title": "Your signal chain"
      },
      {
        "id": "gain",
        "title": "Gain at the source"
      },
      {
        "id": "mics",
        "title": "Three mics and when to use each"
      },
      {
        "id": "ribbon",
        "title": "The R1 MKII ribbon"
      },
      {
        "id": "room",
        "title": "The room: reflections, a quiet corner and noise"
      },
      {
        "id": "vocals",
        "title": "Recording vocals: distance, takes and comping"
      },
      {
        "id": "melodyne",
        "title": "Tuning and timing in Melodyne"
      }
    ],
    "planned": [],
    "keyBox": false
  },
  {
    "id": "composition",
    "name": "Composition",
    "blurb": "What makes a song: one idea at its center, the parts that carry it, the form around it, and how to bend that form on purpose.",
    "lessons": [
      {
        "id": "song",
        "title": "What makes a song"
      },
      {
        "id": "parts",
        "title": "The parts: drums, bass, chords, lead"
      },
      {
        "id": "form",
        "title": "Form: verse, chorus, bridge"
      },
      {
        "id": "contrast",
        "title": "Contrast: what changes between sections"
      },
      {
        "id": "play",
        "title": "Bending the form"
      },
      {
        "id": "finish",
        "title": "Finishing: from loop to song"
      }
    ],
    "planned": [],
    "keyBox": false
  },
  {
    "id": "songs",
    "name": "Songwriting & arrangement",
    "blurb": "Pop structure, contrast between sections, and keeping energy moving over time.",
    "planned": [],
    "lessons": [
      {
        "id": "one",
        "title": "One good song: the smallest production"
      },
      {
        "id": "vignette",
        "title": "A 2½-minute vignette"
      },
      {
        "id": "toplines",
        "title": "Writing toplines over loops"
      },
      {
        "id": "hooks",
        "title": "Pop hooks: rhythm first, then pitch"
      },
      {
        "id": "voicing",
        "title": "Voice leading for pads and vocoders"
      },
      {
        "id": "builds",
        "title": "Builds and drops without drums"
      }
    ],
    "keyBox": false
  },
  {
    "id": "scapes",
    "name": "Soundscapes",
    "blurb": "Textures, generated audio, playable pads, and the five-layer map behind slow, wide music.",
    "planned": [],
    "lessons": [
      {
        "id": "map",
        "title": "The five-layer map"
      },
      {
        "id": "textures",
        "title": "Textures as instruments"
      },
      {
        "id": "bass",
        "title": "Low end"
      },
      {
        "id": "live",
        "title": "Playing it live"
      }
    ],
    "keyBox": false
  },
  {
    "id": "drums",
    "name": "Drums & groove",
    "blurb": "A kit that sits inside the mix: tuned kicks, grainy snares, hats from noise, and swing.",
    "planned": [
      "Pop drums: programming a chorus that lifts"
    ],
    "lessons": [
      {
        "id": "rack",
        "title": "The rack"
      },
      {
        "id": "loops",
        "title": "Three ways to make a loop"
      },
      {
        "id": "kick",
        "title": "A kick in the key"
      },
      {
        "id": "grain",
        "title": "Snares and hats from noise"
      },
      {
        "id": "generate",
        "title": "Generative drums with MIDI Tools"
      },
      {
        "id": "glue",
        "title": "Glue the kit"
      }
    ],
    "keyBox": false
  },
  {
    "id": "sampling",
    "name": "Sampling",
    "blurb": "Cut recordings into drums and textures: Simpler, slicing, a kit from a live session, and resampling. Each lesson’s set comes with its audio, from Blank Tape Sessions.",
    "planned": [],
    "lessons": [
      {
        "id": "find",
        "title": "Find the good part",
        "set": {
          "key": "B major (piano)",
          "tempo": 130,
          "live": "12.4",
          "note": "Two 30-second takes from Blank Tape Sessions, with their audio: drum overheads from “Tell Me Everything Now” and piano from “Wait”."
        }
      },
      {
        "id": "simpler",
        "title": "Simpler’s three modes",
        "set": {
          "key": "B major (piano)",
          "tempo": 130,
          "live": "12.4",
          "note": "Three Simplers, each with a sound from Blank Tape Sessions: a piano chord and a snare hit from “Wait”, and two drum bars from “Tell Me Everything Now”."
        }
      },
      {
        "id": "chop",
        "title": "Chop a live drum take",
        "set": {
          "key": "None (drums)",
          "tempo": 125,
          "live": "12.4",
          "note": "Four bars of the overhead mics from “Wait”, from Blank Tape Sessions, sliced to a Drum Rack, with the drummer’s groove in the Groove Pool."
        }
      },
      {
        "id": "kit",
        "title": "A kit from one session",
        "set": {
          "key": "B major",
          "tempo": 125,
          "live": "12.4",
          "note": "A Drum Rack of single hits from the close and overhead mics of “Wait”, from Blank Tape Sessions: layered kick and snare, a hat and the overheads, with a two-bar pattern."
        }
      },
      {
        "id": "resample",
        "title": "Resample and chop again",
        "set": {
          "key": "B major",
          "tempo": 125,
          "live": "12.4",
          "note": "The kit from “A kit from one session”, through Drum Buss, printed to audio with Resampling, then sliced by beat in Simpler and stretched into a texture."
        }
      }
    ],
    "keyBox": false
  },
  {
    "id": "mix",
    "name": "Mixing & mastering",
    "blurb": "Balance, the vocal chain, bus processing and a gentle master, checked against references.",
    "planned": [],
    "lessons": [
      {
        "id": "static",
        "title": "A static mix: faders and panning only"
      },
      {
        "id": "vocal",
        "title": "The vocal chain, start to finish"
      },
      {
        "id": "buses",
        "title": "Bus processing: drums, music, vocals"
      },
      {
        "id": "width",
        "title": "Width and depth without phase problems"
      },
      {
        "id": "master",
        "title": "Mastering with Ozone Elements or by hand"
      },
      {
        "id": "recipes",
        "title": "Recipes for Saturn 2 and Timeless 3"
      }
    ],
    "keyBox": false
  },
  {
    "id": "sidechain",
    "name": "Sidechaining",
    "blurb": "Letting one sound move another: ducking the bass under the kick, pumping pads, carving room for the vocal, and keyed gates.",
    "lessons": [
      {
        "id": "what",
        "title": "What a sidechain is"
      },
      {
        "id": "duck",
        "title": "Ducking the bass under the kick"
      },
      {
        "id": "pump",
        "title": "Pumping as an effect"
      },
      {
        "id": "carve",
        "title": "Carving space for the vocal"
      },
      {
        "id": "gate",
        "title": "Gates and keyed rhythms"
      }
    ],
    "planned": [],
    "keyBox": false
  }
]

export const RECIPES: Recipe[] = [
  {
    "id": "the-peace",
    "title": "Vocoder chords, like “The Peace”",
    "artist": "underscores",
    "track": "The Peace",
    "album": "U (2026)",
    "summary": "A drumless pop ballad carried by a vocoder chord progression, with reverb and harmonies building around it.",
    "set": {
      "key": "C minor",
      "tempo": 71,
      "live": "12.4",
      "note": "The Lead and Vocoded tracks are empty: record your own vocal on Lead and copy it to Vocoded."
    }
  },
  {
    "id": "the-outside",
    "title": "A vocoded opening, like “The Outside”",
    "artist": "Phoebe Bridgers",
    "track": "The Outside",
    "album": "Lost Weekend (2026)",
    "summary": "A cold, vocoded voice over crackle and hum that hands over to a whispered real voice, with piano and plucked guitar arriving at the chorus.",
    "set": {
      "key": "F major, 12/8",
      "tempo": 80,
      "live": "12.4",
      "note": "The Lead and Vocoded tracks are empty: record your own vocal on Lead and copy it to Vocoded. Lead uses AutoTune Advanced; without it, Live shows the plugin as missing and the rest still plays."
    }
  }
]

export const findTheme = (id: string) => THEMES.find((t) => t.id === id)
export const findRecipe = (id: string) => RECIPES.find((r) => r.id === id)
export const lessonKey = (theme: Theme, lesson: Lesson) => `${theme.id}.${lesson.id}`
