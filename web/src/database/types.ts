/** What an entry describes. Plugins, Live devices, gear and sample packs are things you use; the rest are ways to get a result. */
export type Kind = 'plugin' | 'device' | 'gear' | 'samples' | 'technique' | 'sound' | 'style'

export const KIND_LABELS: Record<Kind, string> = {
  plugin: 'Plugin',
  device: 'Live device',
  gear: 'Gear',
  samples: 'Sample pack',
  technique: 'Technique',
  sound: 'Sound',
  style: 'Style',
}

export interface Entry {
  /** The URL slug: /database/<id>. */
  id: string
  title: string
  kind: Kind
  /** Tool names from TOOL_GROUPS in ~/studio. database.test.ts fails on a name that isn't there. */
  tools: string[]
  /** One sentence: what it is. Shown on the search card. */
  summary: string
  /** How it works, with the real names of its controls. */
  what: string
  useFor: string[]
  example: { title: string; steps: string[] }
  /** Words someone might search for: descriptions ("grimy", "tape"), other names and misspellings. */
  aliases: string[]
  /** Ids of other entries. */
  related: string[]
  /** Production lesson keys, as in ~/studio (`theme.lesson` or `recipe.<id>`). */
  lessons?: string[]
  /** Where the facts come from: the maker's page or manual. */
  source: { label: string; href: string }
}

/** Shorter tool names for search cards, where the full names from ~/studio would wrap. */
export function shortTool(name: string): string {
  if (name.startsWith('FabFilter')) return 'FabFilter'
  if (name.startsWith('Ableton Live')) return 'Live 12'
  if (name.startsWith('Soundtoys')) return 'Soundtoys'
  if (name.startsWith('Extensions')) return 'Extensions'
  if (name.startsWith('Synplant')) return 'Synplant 2'
  if (name.startsWith('Arturia')) return 'V Collection'
  if (name.startsWith('Chord-O-Mat')) return 'Chord-O-Mat'
  if (name.startsWith('Goldbaby')) return 'Goldbaby'
  return name
}
