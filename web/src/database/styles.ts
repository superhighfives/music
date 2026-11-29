import type { Entry } from './types'

/**
 * Styles: what a genre's production sounds like, and which entries get you there. The descriptions are
 * general production practice; control names in the examples come from the linked entries' sources.
 */

const LIVE = 'Ableton Live 12 Suite'
const ST = 'Soundtoys 5.5'
const AUDIO_FX = 'https://www.ableton.com/en/live-manual/12/live-audio-effect-reference/'

export const STYLES: Entry[] = [
  {
    id: 'ambient-style',
    title: 'Ambient',
    kind: 'style',
    tools: [LIVE, ST],
    summary: 'Slow, spacious music built from long tones, texture and gradual change instead of beats.',
    what: 'Ambient music puts space and texture first. Sounds are long and change slowly, often over minutes. Reverb, delay and granular effects turn short sounds into beds. Parts loop at different lengths, so the music keeps shifting without anyone playing a new note.',
    useFor: ['Soundscapes and beds', 'Film and game cues', 'Music to fall asleep or focus to'],
    example: {
      title: 'A bed from one chord',
      steps: [
        'Play one long chord on a pad and record 8 bars.',
        'Send it to a return with Hybrid Reverb on the Shimmer algorithm, Dry/Wet at 100%.',
        'Put Spectral Time on the pad, turn on Freezer and choose Retrigger, for a slowly stepping freeze.',
        'Loop a second part at a different length, such as 7 bars against 8, so the two drift apart.',
      ],
    },
    aliases: ['ambient', 'drone', 'soundscape', 'atmospheric', 'texture', 'eno', 'calm', 'sleep music', 'pads'],
    related: ['shimmer-reverb', 'reverse-shimmer-echo', 'ext-ambient', 'granulator-iii', 'spectral-time', 'spaceblender'],
    lessons: ['scapes.map', 'scapes.textures', 'songs.vignette'],
    source: { label: 'Live 12 manual: Spectral Time', href: `${AUDIO_FX}#spectral-time` },
  },
  {
    id: 'dub-style',
    title: 'Dub',
    kind: 'style',
    tools: [LIVE, ST],
    summary: 'Bass-heavy, sparse mixes where echo, reverb and dropouts are played like instruments.',
    what: 'Dub strips a song down to drums and bass, then plays the mixer. Single hits and words are thrown into long, filtered echoes. Parts drop out and return. Spring reverb and tape delay with high feedback are its signature sounds.',
    useFor: ['Remixes and versions', 'Spacious, bass-led grooves', 'Learning to perform a mix'],
    example: {
      title: 'Perform a dub mix',
      steps: [
        'Put EchoBoy on a return with the Space Echo style and Feedback high.',
        'Map the send knobs for snare and vocal to a controller.',
        'Record the Arrangement while you mute parts and throw single hits into the echo.',
        'Ride High Cut on EchoBoy down so the repeats get darker as they build.',
      ],
    },
    aliases: ['dub', 'reggae', 'dub techno', 'echo', 'spring reverb', 'version', 'sound system', 'delay throws'],
    related: ['dub-delay', 'grimy-delay', 'echoboy', 'echo', 'delay'],
    source: { label: 'EchoBoy User’s Guide (Version 5)', href: 'https://www.soundtoys.com/wp-content/uploads/EchoBoy-Manual.pdf' },
  },
  {
    id: 'lo-fi-style',
    title: 'Lo-fi',
    kind: 'style',
    tools: [LIVE, ST],
    summary: 'Relaxed beats that sound worn: dusty drums, soft chords, crackle and a dark top end.',
    what: 'Lo-fi makes clean recordings sound old and used. Drums are loose and quiet, and chords are soft and jazzy. Vinyl crackle, lowered sample rates and tape saturation add wear. The high end is rolled off, so nothing sounds sharp.',
    useFor: ['Study and chill beats', 'Interludes and short loops', 'Making a clean sketch sound warm and worn'],
    example: {
      title: 'Wear down a clean loop',
      steps: [
        'Put Vinyl Distortion on the loop and raise Crackle Density and Crackle Volume a little.',
        'Add Redux after it and lower Bits and Rate until the hats lose their shine.',
        'Add Saturator with a low Drive for warmth.',
        'Put EQ Eight last and roll off the high end with a High cut band.',
      ],
    },
    aliases: ['lo-fi', 'lofi', 'lo fi', 'lofi hip hop', 'chillhop', 'chill beats', 'dusty', 'vinyl', 'crackle', 'tape', 'boom bap', 'study beats'],
    related: ['lo-fi-crunch', 'vinyl-distortion', 'redux', 'saturator', 'eq-eight', 'decapitator', 'humanized-drums'],
    source: { label: 'Live 12 manual: Vinyl Distortion', href: `${AUDIO_FX}#vinyl-distortion` },
  },
  {
    id: 'vocoder-ballad',
    title: 'Vocoder ballad',
    kind: 'style',
    tools: [LIVE],
    summary: 'A drumless pop ballad carried by vocoded chords, with harmonies and reverb building around it.',
    what: 'A chord synth plays through a vocoder on the vocal, so the singer’s words come out as chords. With no drums, the pulse comes from the chords and the words. Reverb and extra harmonies arrive over the song while the vocoder stays central.',
    useFor: ['Intimate pop ballads', 'A vocoder refrain between verses', 'Songs that build without drums'],
    example: {
      title: 'Set up the vocoder',
      steps: [
        'Put a bright, simple synth on a MIDI track and set Audio To to Sends Only.',
        'Put Vocoder on a copy of the vocal. Set Carrier to External and choose the synth track, Post FX.',
        'Write chords that move each voice as little as possible.',
        'Blend the vocoded copy under the dry lead, and raise the reverb send over the song.',
      ],
    },
    aliases: ['vocoder', 'vocoder pop', 'drumless', 'ballad', 'imogen heap', 'harmonies', 'robot choir', 'talkbox'],
    related: ['vocoder', 'drift', 'vocal-plate', 'robot-vocal'],
    lessons: ['recipe.the-peace'],
    source: { label: 'Live 12 manual: Vocoder', href: `${AUDIO_FX}#vocoder` },
  },
]
