#!/usr/bin/env python3
"""Build a by-type index of the sample library: Kicks, Snares, Hats, Loops by BPM, and so on.

Usage: python3 tools/samples/index_samples.py [--dry-run] [--root ~/Music/Production/Samples]

The index is a folder of hard links (By Type/ inside the root): each is a second name for the
same file, so it takes no extra space, and every app, Live and Push included, sees an ordinary
sample. backup-music.sh keeps them as links on the drive (rsync -H). macOS refuses hard links
inside ~/Documents, which iCloud manages, so keep the library elsewhere.

Each name starts with its pack, and loops and tonal sounds start with their BPM or key, so a
folder sorts into something you can audition down.

Running it again only adds and removes what changed. It never touches the packs themselves:
the links it made are listed in By Type/.index.json, and only those are removed. Deleting
By Type entirely is safe too; the next run rebuilds it.
"""
import argparse
import json
import os
import re
import sys
from collections import Counter
from pathlib import Path

SOURCES = ["Drums", "Splice"]
INDEX = "By Type"
AUDIO = {".wav", ".aif", ".aiff"}

# Folders that duplicate samples found elsewhere (Maschine and Kontakt copies), or that
# are better browsed as they are: Anti Drum is already one folder per found instrument.
SKIP_DIR = re.compile(r"(\.kit\.samples|\.gru\.samples|__ni_smpl_add__)$", re.I)
SKIP_PACK = {"Anti Drum I", "Anti Drum II"}

DRUM_TYPES = [  # first match wins, checked against the file name before its folders
    ("Kicks", {"kick", "kicks", "kik", "bd", "bassdrum", "kck"}),
    ("Snares", {"snare", "snares", "sd", "snr"}),
    ("Claps & Snaps", {"clap", "claps", "cp", "snap", "snaps", "fingersnap", "fingersnaps"}),
    ("Hats", {"hihat", "hihats", "hat", "hats", "hatz", "hh", "ch", "oh", "chh", "ohh"}),
    ("Cymbals", {"cymbal", "cymbals", "cymbols", "crash", "crashes", "ride", "rides",
                 "cym", "cy", "splash", "china"}),
    ("Toms", {"tom", "toms", "tm"}),
    ("Percussion", {"perc", "percs", "percussion", "shaker", "shakers", "tamb", "tambourine",
                    "conga", "congas", "bongo", "bongos", "cowbell", "cb", "clave", "claves",
                    "rim", "rims", "rimshot", "rimshots", "rs", "block", "cabasa", "agogo",
                    "guiro", "triangle", "taiko", "chappa", "cage", "shk", "tambo"}),
]
LOOP = {"loop", "loops", "fill", "fills", "break", "breaks", "sequence", "sequences",
        "sequenced", "pattern", "patterns", "groove", "roll", "rolls"}
DRUMMY = {"drum", "drums", "drumz", "beat", "top", "tops"} | set().union(*(w for _, w in DRUM_TYPES))
TONAL = {"tonal", "melodic", "melody", "synth", "synths", "piano", "chord", "chords", "rhodes",
         "guitar", "bass", "keys", "instruments", "instrument", "tones", "pad", "pads", "lead",
         "pluck", "arp", "winds", "vocal", "vox", "organ", "bell", "bells", "stab", "stabs"}
TEXTURE = {"texture", "textures", "atmosphere", "atmospheres", "ambience", "ambient", "drone",
           "drones", "field", "recording", "recordings", "foley", "natural", "digital", "wallpaper"}
FX = {"fx", "sfx", "riser", "risers", "impact", "impacts", "sweep", "sweeps", "noise", "whoosh",
      "downlifter", "uplifter", "feedback", "glitch", "transition", "reverse", "sound", "design"}

KEY = re.compile(r"(?:^|_)([A-G])(#|b|s)?(maj|min|m|major|minor)?(?=_|$)")
BPM = re.compile(r"(?:^|_)(\d{2,3})(?:\.\d+)?(?:_?bpm)?(?=_|$)", re.I)


def words(text):
    """Split CamelCase, snake_case, digits and spaces into lowercase words: 808BD_TambShort -> 808 bd tamb short."""
    return [w.lower() for w in re.findall(r"[A-Z]+(?=[A-Z][a-z])|[A-Z]?[a-z]+|[A-Z]+|\d+", text)]


def pack_name(rel):
    """A short name for the pack (or drum machine) a file belongs to."""
    parts = rel.parts
    if parts[0] == "Splice":
        name = parts[1]
        name = re.sub(r"^(Sounds|Originals)\s+", "", name)
        name = re.sub(r"\s+(Sample|Sound)\s+Pack(\s+Vol\s+\d+)?$|\s+Sample\s+Pack$", "", name)
        return name
    pack = parts[1]
    if pack.startswith("Goldbaby Tape Drum Machines"):
        sub = parts[3] if parts[2] == "TDMVol2_Samples" else parts[2]
        return f"Goldbaby {sub}"
    if pack.startswith("Goldbaby MPC60"):
        return "Goldbaby MPC60 " + ("TR" if "Volume 1" in parts[2] else "Vinyl")
    if pack == "The Tape Sample Pack":
        return f"Tape {parts[2]}"
    return pack


def key_of(stem):
    m = None
    for m in KEY.finditer(stem):
        pass
    if not m:
        return None
    note, acc, qual = m.groups()
    acc = {"s": "#"}.get(acc, acc or "")
    minor = qual in ("m", "min", "minor")
    return f"{note}{acc}{'m' if minor else ''}"


def bpm_of(stem):
    for m in BPM.finditer(stem):
        n = int(m.group(1))
        if 60 <= n <= 200:
            return n
    return None


def classify(rel):
    """Return the folder (inside By Type) and the name prefix for one sample, or None to skip it."""
    stem = rel.stem
    name_w = set(words(stem))
    dir_w = set(w for p in rel.parts[2:-1] for w in words(p))  # not the pack's own name
    all_w = name_w | dir_w
    k = key_of(stem) if rel.parts[0] == "Splice" else None  # Goldbaby's _A_ is a variant, not a key
    key = f"{k} · " if k else ""

    # The pack's own folders (BATHS_tonal, BLACK_MILK_fx, LINDEN_JAY_drums) say what a sound
    # is better than words in its name do, so they decide first; the name breaks ties.
    # Everything under Drums is a drum machine or kit, bells and stabs included. A sound
    # with a key in its name is playable, even in a folder of textures.
    if rel.parts[0] == "Drums":
        kind = "drum"
    else:
        kind = sort_of(dir_w) or sort_of(name_w) or ("tonal" if k else None)
        if k and kind in ("fx", "texture"):
            kind = "tonal"

    if all_w & LOOP:
        bpm = bpm_of(stem)
        lead = f"{bpm:03d} · " if bpm else "--- · "
        if kind == "drum":
            return "Loops/Drums", lead
        if kind == "tonal":
            return "Loops/Tonal", lead + key
        return "Loops/Textures & FX", lead

    if kind == "drum":
        for wordset in (name_w, dir_w):  # here the file's own name is the better guide
            for folder, keys in DRUM_TYPES:
                if wordset & keys or (folder == "Kicks" and {"bass", "drum"} <= wordset) \
                        or (folder == "Hats" and {"hi", "hat"} <= wordset):
                    return f"One Shots/{folder}", ""
        return "One Shots/Percussion", ""
    if kind == "tonal":
        return "Tonal", key
    if kind == "fx":
        return "Textures & FX/FX", ""
    if kind == "texture":
        return "Textures & FX/Textures", ""
    return "Other", ""


def sort_of(wordset):
    """drum, tonal, fx or texture, from the words of a name or path; None if they don't say."""
    if wordset & DRUMMY:
        return "drum"
    if wordset & TONAL:
        return "tonal"
    if wordset & FX:
        return "fx"
    if wordset & TEXTURE:
        return "texture"
    return None


def wanted(root):
    out, counts = {}, Counter()
    for src in SOURCES:
        for dirpath, dirnames, filenames in os.walk(root / src):
            dirnames[:] = sorted(d for d in dirnames if not SKIP_DIR.search(d))
            for fn in sorted(filenames):
                path = Path(dirpath) / fn
                if path.suffix.lower() not in AUDIO or fn.startswith("._"):
                    continue
                rel = path.relative_to(root)
                if rel.parts[0] == "Drums" and rel.parts[1] in SKIP_PACK:
                    continue
                folder, prefix = classify(rel)
                link = f"{folder}/{prefix}{pack_name(rel)} · {path.name}"
                if link in out:  # the same file name twice in one pack: keep both
                    link = f"{folder}/{prefix}{pack_name(rel)} · {rel.parent.name} · {path.name}"
                n = 2
                while link in out:  # and its folder's name too
                    link = f"{folder}/{prefix}{pack_name(rel)} · {rel.parent.name} {n} · {path.name}"
                    n += 1
                out[link] = rel.as_posix()
                counts[folder] += 1
    return out, counts


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--root", default="~/Music/Production/Samples")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    root = Path(args.root).expanduser()
    index = root / INDEX
    manifest_path = index / ".index.json"
    old = json.loads(manifest_path.read_text()) if manifest_path.exists() else {}

    new, counts = wanted(root)
    removed = added = 0
    for link, src in old.items():
        if new.get(link) != src:
            removed += 1
            if not args.dry_run:
                (index / link).unlink(missing_ok=True)
    for link, src in new.items():
        target = index / link
        if old.get(link) == src and target.exists() and os.path.samefile(target, root / src):
            continue
        added += 1
        if not args.dry_run:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.unlink(missing_ok=True)
            os.link(root / src, target)
    if not args.dry_run:
        for d in sorted(index.rglob("*"), reverse=True):  # drop folders left empty
            if d.is_dir() and not any(p.name != ".DS_Store" for p in d.iterdir()):
                (d / ".DS_Store").unlink(missing_ok=True)
                d.rmdir()
        index.mkdir(exist_ok=True)
        manifest_path.write_text(json.dumps(new, indent=1, sort_keys=True, ensure_ascii=False))

    for folder, n in sorted(counts.items()):
        print(f"{n:6d}  {folder}")
    print(f"{sum(counts.values()):6d}  in all; {added} added, {removed} removed"
          + (" (dry run)" if args.dry_run else ""))


if __name__ == "__main__":
    sys.exit(main())
