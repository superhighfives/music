"""Clears other people's library paths out of a Live set before it goes on the site.

Ableton's factory presets remember where they were saved, on their sound designers' machines
(/Users/pma/..., Dropbox (Ableton AG)), in each device's PresetRef and LastPresetRef. Live doesn't need those
paths to open a set, so this blanks every path under them. Sample references are left alone.

    python3 web/scripts/scrub-als.py web/public/templates/experiment.als
"""

import gzip
import re
import sys

# A PresetRef or LastPresetRef block, and the path fields inside it.
PRESET_REF = re.compile(r'<(Last)?PresetRef>.*?</(Last)?PresetRef>', re.S)
PATH = re.compile(r'<(RelativePath|Path) Value="[^"]*" />')


def scrub(xml: str) -> tuple[str, int]:
    count = 0

    def clear(block: re.Match) -> str:
        nonlocal count
        cleared, n = PATH.subn(lambda m: f'<{m.group(1)} Value="" />', block.group(0))
        count += n
        return cleared

    return PRESET_REF.sub(clear, xml), count


for path in sys.argv[1:]:
    with gzip.open(path, 'rt', encoding='utf-8') as f:
        xml = f.read()
    cleaned, count = scrub(xml)
    left = cleaned.count('/Users/')
    with gzip.open(path, 'wt', encoding='utf-8') as f:
        f.write(cleaned)
    print(f'{path}: cleared {count} preset paths, {left} /Users/ paths left')
