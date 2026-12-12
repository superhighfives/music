#!/usr/bin/env python3
"""Make Live Drum Rack presets from the drum sample packs.

Usage: python3 tools/samples/make_drum_racks.py [--dry-run] [--only NAME]

Writes one .adg per kit to User Library/Presets/Instruments/Drum Rack/<Source>/<Kit>.adg:

  Goldbaby  the curated kits of Tape Drum Machines Vol 2, and one kit per machine of Vol 1
            and the MPC60 volumes, one take of each sound
  Tape      808 and 909 from The Tape Sample Pack, the Tape takes
  Splice    a kit per Splice pack with drum one-shots

Every kit has the same layout, so kits swap on Push without moving your patterns. The first
16 pads (C1 to D#2) follow the General MIDI drum map: kick C1, rim C#1, snare D1, clap D#1,
closed hat F#1, open hat A#1, toms, crash and ride; hats share a choke group. The rest of a
kit's sounds go on the pads above, kicks first.

The racks are built from Live's own Coral Kit: its first pad, a plain Simpler, is cloned for
every sample. The samples stay where they are; a rack refers to them by path. Running it again
rewrites only the racks it made (listed in Drum Rack/.generated.json), never one you saved.
"""
import argparse
import gzip
import json
import os
import re
import struct
import sys
from html import escape, unescape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import index_samples  # noqa: E402

SAMPLES = Path("~/Music/Production/Samples").expanduser()


def user_library():
    """Live's User Library, as set in Settings → Library.

    Live keeps it in Library.cfg in its newest preferences folder, as a folder and a name.
    Stops rather than guess: racks written anywhere else wouldn't show up in Live.
    """
    try:
        prefs = Path("~/Library/Preferences/Ableton").expanduser()
        cfgs = sorted(prefs.glob("Live */Library.cfg"), key=lambda p: p.stat().st_mtime, reverse=True)
        m = cfgs and re.search(
            r'<UserLibrary>.*?<ProjectName Value="([^"]*)" />\s*<ProjectPath Value="([^"]*)" />',
            cfgs[0].read_text(errors="replace"), re.S)
    except OSError as err:
        sys.exit(f"error: can't read Live's Library.cfg: {err}")
    if not m:
        sys.exit("error: can't find the User Library in Live's Library.cfg; open Live once, then retry")
    return Path(unescape(m.group(2))) / unescape(m.group(1))
TEMPLATE = "Contents/App-Resources/Core Library/Racks/Drum Racks/Sampled/Coral Kit.adg"
MAX_PADS = 64

# ---- what each sample is -------------------------------------------------------------------

L = r"(?<![a-z])"  # not preceded by a letter, so 808bd and _bd match but abdomen doesn't
ROLES = [  # first match wins
    ("kick", rf"{L}(bd|kick|kik|kck|bassdrum|bass drum)"),
    ("snare", rf"{L}(sd|snare|snr)"),
    ("clap", rf"{L}(clap|cp(?![a-z])|handclap|snap|fingersnap)"),
    ("rim", rf"{L}(rim|rs(?![a-z])|sidestick|stick)"),
    ("hat", rf"{L}(hh|hat|hihat|hi hat|hi_hat|chh|ohh|phh|ch(?![a-z])|oh(?![a-z]))|hihat|hi hat"),
    ("tom", rf"{L}(tom|lt(?![a-z])|mt(?![a-z])|ht(?![a-z])|ft(?![a-z]))|toms?(?![a-z])"),
    ("crash", rf"{L}(crash|cym|cy(?![a-z])|splash|china)"),
    ("ride", rf"{L}ride"),
]
OPEN_HAT = rf"hho|ohh|{L}oh(?![a-z])|open"
PEDAL_HAT = rf"phh|pedal|{L}ph(?![a-z])"
TOM_LOW = rf"{L}(lo(?![a-z])|low|lt|ft|floor)"
TOM_HIGH = rf"{L}(hi(?![a-z])|high|ht)"


def role_of(path, strip_prefix):
    """kick, snare, clap, rim, hat, hat_open, hat_pedal, tom_low, tom_mid, tom_high, crash, ride or perc."""
    stem = path.stem.lower().replace("-", "_")
    texts = [stem, path.parent.name.lower()]
    if strip_prefix and "_" in stem:
        # Goldbaby names start with the machine (cr78_cow, lm1_bd1), which can read as a
        # drum; try without it first. Some keep the drum in it (808bd_kult), so fall back.
        texts.insert(0, stem.split("_", 1)[1])
    for text in texts:
        for role, pattern in ROLES:
            if re.search(pattern, text):
                if role == "hat":
                    return "hat_open" if re.search(OPEN_HAT, text) else \
                        "hat_pedal" if re.search(PEDAL_HAT, text) else "hat"
                if role == "tom":
                    return "tom_low" if re.search(TOM_LOW, text) else \
                        "tom_high" if re.search(TOM_HIGH, text) else "tom_mid"
                return role
    return "perc"


# The 16 pads from C1, each with the roles that can fill it, best first.
GM = [
    (36, ["kick"]), (37, ["rim", "perc"]), (38, ["snare"]), (39, ["clap", "rim"]),
    (40, ["snare", "clap"]), (41, ["tom_low", "tom_mid", "tom_high"]), (42, ["hat", "hat_pedal"]),
    (43, ["tom_mid", "tom_low", "tom_high"]), (44, ["hat_pedal", "hat"]),
    (45, ["tom_high", "tom_mid", "tom_low"]), (46, ["hat_open"]), (47, ["perc"]), (48, ["kick"]),
    (49, ["crash", "ride"]), (50, ["perc"]), (51, ["ride", "crash"]),
]
EXTRA_ORDER = ["kick", "snare", "clap", "rim", "hat", "hat_pedal", "hat_open", "tom_low",
               "tom_mid", "tom_high", "crash", "ride", "perc"]


def layout(files, strip_prefix):
    """Assign files to MIDI notes: GM pads first, then the rest from E2 up. Returns [(note, path, role)]."""
    pools = {r: [] for r in EXTRA_ORDER}
    for f in files:
        pools[role_of(f, strip_prefix)].append(f)
    pads, note = [], 52
    for n, wants in GM:
        for r in wants:
            if pools[r]:
                pads.append((n, pools[r].pop(0), r))
                break
    # The rest take turns by drum, so a big pack's kit isn't 50 kicks before its first hat.
    while any(pools.values()):
        for r in EXTRA_ORDER:
            if pools[r]:
                if note > 35 + MAX_PADS:
                    return pads
                pads.append((note, pools[r].pop(0), r))
                note += 1
    return pads


# ---- one take of each sound ---------------------------------------------------------------

# Goldbaby records each hit through several machines: _T1A, _T2S (tape), _C2A (cassette),
# _aOrig (dry), sometimes with -R2 round robins. Tape Sample Pack: _Orig, _Tape, _TapeSat, _X.
TAKE = re.compile(r"(?:[_-](?:aOrig|Orig|Tape|TapeSat|X|st|R\d|[CT]\d[AS]|V\d))+$")
PREFER = ["T1A", "T2A", "C2A", "Tape", "T1S", "T2S", "C2S", "aOrig", "Orig"]


def one_take_each(files, prefer=PREFER):
    sounds = {}
    for f in files:
        m = TAKE.search(f.stem)
        key = f.parent / (f.stem[:m.start()] if m else f.stem)
        sounds.setdefault(key, []).append((m.group(0) if m else "", f))

    def rank(item):
        take = item[0]
        for i, p in enumerate(prefer):
            if re.search(rf"(?<![A-Za-z]){p}(?![A-Za-z])", take):
                return (i, take)
        return (len(prefer), take)
    return [min(takes, key=rank)[1] for _, takes in sorted(sounds.items())]


def wavs(folder):
    return sorted(p for p in folder.rglob("*") if p.suffix.lower() == ".wav"
                  and not p.name.startswith("._") and not index_samples.SKIP_DIR.search(p.parent.name))


def kits():
    """Yield (source, kit name, files, strip_prefix)."""
    d = SAMPLES / "Drums"
    v2 = d / "Goldbaby Tape Drum Machines Vol 2" / "TDMvol2_Kits"
    for folder in sorted(v2.glob("*.kit.Samples")):
        yield "Goldbaby", folder.name.removesuffix(".kit.Samples"), \
            one_take_each(sorted(p for p in folder.iterdir() if p.suffix.lower() == ".wav")), True
    v1 = d / "Goldbaby Tape Drum Machines Vol 1"
    for folder in sorted(p for p in v1.glob("*") if p.is_dir()):
        yield "Goldbaby", folder.name, one_take_each(wavs(folder)), True
    mpc = d / "Goldbaby MPC60 VOL 1 & 2"
    for vol, name in (("Volume 1 (TR)", "MPC60 TR"), ("Volume 2 (Vinyl)", "MPC60 Vinyl")):
        yield "Goldbaby", name, wavs(mpc / vol), False
    for machine in ("808", "909"):
        yield "Tape", f"{machine} Tape", one_take_each(wavs(d / "The Tape Sample Pack" / machine),
                                                       prefer=["Tape"]), False
    splice = SAMPLES / "Splice"
    for pack in sorted(p for p in splice.glob("*") if p.is_dir()):
        shots = [p for p in wavs(pack)
                 if index_samples.classify(p.relative_to(SAMPLES))[0].startswith("One Shots/")]
        if len(shots) >= 8:
            yield "Splice", index_samples.pack_name(pack.relative_to(SAMPLES) / "x"), shots, False


# ---- writing the rack -------------------------------------------------------------------------

def wav_info(path):
    """(frames, sample rate) from a WAV header."""
    with open(path, "rb") as f:
        riff, _, wave = struct.unpack("<4sI4s", f.read(12))
        if riff != b"RIFF" or wave != b"WAVE":
            raise ValueError(f"not a WAV file: {path}")
        rate = align = None
        while True:
            head = f.read(8)
            if len(head) < 8:
                raise ValueError(f"no data chunk: {path}")
            cid, size = struct.unpack("<4sI", head)
            if cid == b"fmt ":
                fmt = f.read(size)
                _, _, rate, _, align = struct.unpack("<HHIIH", fmt[:14])
                f.seek(size % 2, 1)
            elif cid == b"data":
                return size // align, rate
            else:
                f.seek(size + size % 2, 1)


def sample_ref(path):
    frames, rate = wav_info(path)
    st = path.stat()
    return frames, rate, f"""<SampleRef>
													<FileRef>
														<RelativePathType Value="0" />
														<RelativePath Value="" />
														<Path Value="{escape(str(path))}" />
														<Type Value="2" />
														<LivePackName Value="" />
														<LivePackId Value="" />
														<OriginalFileSize Value="{st.st_size}" />
														<OriginalCrc Value="0" />
														<SourceHint Value="" />
													</FileRef>
													<LastModDate Value="{int(st.st_mtime)}" />
													<SourceContext />
													<SampleUsageHint Value="0" />
													<DefaultDuration Value="{frames}" />
													<DefaultSampleRate Value="{rate}" />
													<SamplesToAutoWarp Value="0" />
												</SampleRef>"""


def one(pattern, repl, text, count=1):
    new, n = re.subn(pattern, lambda m: repl, text, count=count, flags=re.S)
    if n != count:
        raise ValueError(f"template changed: expected {count} of {pattern!r}, found {n}")
    return new


def pad_xml(template, i, note, path, role):
    frames, rate, ref = sample_ref(path)
    name = escape(path.stem)
    x = one(r'<DrumBranchPreset Id="\d+">', f'<DrumBranchPreset Id="{i}">', template)
    x = re.sub(r'(<DrumBranchPreset Id="\d+">\s*)<Name Value="[^"]*" />',
               lambda m: m.group(1) + f'<Name Value="{name}" />', x, count=1)
    x = re.sub(r'(<MultiSamplePart [^>]*>\s*<LomId Value="0" />\s*)<Name Value="[^"]*" />',
               lambda m: m.group(1) + f'<Name Value="{name}" />', x, count=1)
    x = one(r"<SampleRef>.*?</SampleRef>", ref, x)
    end = frames - 1
    x = one(r'<SampleEnd Value="\d+" />', f'<SampleEnd Value="{end}" />', x)
    x = re.sub(r'(<(?:Sustain|Release)Loop>\s*<Start Value="0" />\s*)<End Value="\d+" />',
               lambda m: m.group(1) + f'<End Value="{end}" />', x, count=2)
    x = one(r'<ReceivingNote Value="\d+" />', f'<ReceivingNote Value="{128 - note}" />', x)
    choke = 1 if role.startswith("hat") else 0
    x = one(r'<ChokeGroup Value="\d+" />', f'<ChokeGroup Value="{choke}" />', x)
    return x


def build(template_xml, pads):
    branches = re.search(r"(<BranchPresets>)(.*?)(\n\t\t</BranchPresets>)", template_xml, re.S)
    first = re.search(r'\t*<DrumBranchPreset Id="0">.*?</DrumBranchPreset>', branches.group(2), re.S).group(0)
    body = "\n".join(pad_xml(first, i, n, p, r) for i, (n, p, r) in enumerate(pads))
    x = template_xml[:branches.start(2)] + "\n" + body + template_xml[branches.end(2):]
    # The only paths a kit needs are its samples. The rest are preset references left from
    # Ableton's build machines (/Users/pma/Desktop, Coral Kit itself); Live fills them in.
    keep = escape(str(SAMPLES))
    x = re.sub(r'<Path Value="([^"]*)" />',
               lambda m: m.group(0) if m.group(1).startswith(keep) else '<Path Value="" />', x)
    x = re.sub(r'<RelativePath Value="[^"]+" />', '<RelativePath Value="" />', x)
    return x


def live_app():
    apps = sorted(Path("/Applications").glob("Ableton Live 12*.app"))
    for app in apps:
        if (app / TEMPLATE).exists():
            return app
    sys.exit("error: no Ableton Live 12 with Coral Kit in /Applications")


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--dry-run", action="store_true", help="print the kits; write nothing")
    ap.add_argument("--only", help="make only kits whose name contains this")
    args = ap.parse_args()

    global OUT
    OUT = user_library() / "Presets/Instruments/Drum Rack"
    template = gzip.decompress((live_app() / TEMPLATE).read_bytes()).decode("utf-8")
    manifest_path = OUT / ".generated.json"
    made = set(json.loads(manifest_path.read_text())) if manifest_path.exists() else set()

    written, produced = [], set()
    for source, name, files, strip in kits():
        if args.only and args.only.lower() not in name.lower():
            continue
        if not files:  # the pack isn't here (any more)
            continue
        pads = layout(files, strip)
        target = OUT / source / f"{name}.adg"
        rel = target.relative_to(OUT).as_posix()
        produced.add(rel)
        roles = {}
        for _, _, r in pads:
            roles[r] = roles.get(r, 0) + 1
        summary = ", ".join(f"{n} {r}" for r, n in roles.items())
        if target.exists() and rel not in made:
            print(f"skip   {rel}: not made by this script (rename or delete it to regenerate)")
            continue
        print(f"{len(pads):3d} pads  {rel}  ({summary})")
        if args.dry_run:
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(gzip.compress(build(template, pads).encode("utf-8")))
        written.append(rel)
    # A rack this script made whose pack has gone would only load as missing samples.
    gone = set() if args.only else made - produced
    for rel in sorted(gone):
        print(f"remove {rel}: its pack is gone")
        if not args.dry_run:
            (OUT / rel).unlink(missing_ok=True)
            folder = (OUT / rel).parent
            if folder.is_dir() and not any(p.name != ".DS_Store" for p in folder.iterdir()):
                (folder / ".DS_Store").unlink(missing_ok=True)
                folder.rmdir()
    if not args.dry_run:
        OUT.mkdir(parents=True, exist_ok=True)
        manifest_path.write_text(json.dumps(sorted((made - gone) | set(written)), indent=1))


if __name__ == "__main__":
    main()
