#!/bin/zsh
# Keep the music library on the Mini and its copy on a drive in step, one way at a time.
# Usage: zsh setup/scripts/sync-music.sh [--dry-run] [--force] push|pull <volume>
#
#   sync-music.sh push Music   copies ~/Music/Production to /Volumes/Music/Music
#   sync-music.sh pull Music   copies /Volumes/Music/Music back to ~/Music/Production
#
# The Mini is the base. Push before taking the drive away (it is also the backup); pull
# when it comes back with work from another computer. Only the Music folder on the drive
# changes; the rest of the drive is left alone. Files a sync would delete or overwrite are
# not lost: their old copies move to .deleted/<date> on the side being changed. Empty
# those folders by hand when you need the space.
#
# The drive remembers when it was last synced (Music/.last-sync). A push stops if the drive
# has changed since then, and a pull stops if the Mini has: sync the other way first, or
# pass --force to overwrite those changes (their old copies still go to .deleted).
# MUSIC_SRC overrides the library, ~/Music/Production.
set -euo pipefail
dry=0 force=0
while [[ "${1:-}" == --* ]]; do
  case "$1" in
    (--dry-run) dry=1 ;;
    (--force) force=1 ;;
    (*) echo "error: unknown option $1" >&2; exit 2 ;;
  esac
  shift
done
(( $# == 2 )) && [[ "$1" == (push|pull) ]] || { sed -n '3,6p' "$0" | sed 's/^# \{0,1\}//' >&2; exit 2; }
direction="$1" volume="$2"

# A path is a volume only if something is mounted there: an unplugged drive can leave an
# empty folder at /Volumes/<name>, and copying into it would fill the boot disk.
mounted() { [[ "$(df "/Volumes/$1" 2>/dev/null | awk 'NR==2 {print $NF}')" == "/Volumes/$1" ]]; }
mounted "$volume" || { echo "error: /Volumes/$volume is not a mounted volume" >&2; exit 1; }

library="${MUSIC_SRC:-$HOME/Music/Production}"
drive="/Volumes/$volume/Music"
marker="$drive/.last-sync"
if [[ $direction == push ]]; then src="$library" dest="$drive"; else src="$drive" dest="$library"; fi

# Copying from an empty or missing folder with --delete would empty the destination.
[[ -d "$src" && -n "$(ls -A "$src" | grep -v -x -e .last-sync -e .deleted -e .DS_Store)" ]] ||
  { echo "error: $src is missing or empty" >&2; exit 1; }

# Has the side about to be overwritten changed since the last sync? Finder's .DS_Store
# files change just from browsing, so they don't count.
if [[ -e "$marker" ]] && (( ! force )); then
  changed=("${(@f)$(find "$dest" -type f -newer "$marker" ! -name .DS_Store \
    ! -path "$dest/.deleted/*" ! -path "$marker" 2>/dev/null)}")
  changed=(${changed:#})
  if (( ${#changed} )); then
    other=$([[ $direction == push ]] && echo pull || echo push)
    echo "error: $dest has ${#changed} files changed since the last sync, for example:" >&2
    printf '    %s\n' "${changed[@]:0:5}" >&2
    echo "  $other first to keep them, or rerun with --force to overwrite them" >&2
    echo "  (their old copies would move to $dest/.deleted)" >&2
    exit 1
  fi
fi

# .deleted and .last-sync are excluded so neither side's history or marker is copied or
# deleted. Extended attributes (-E) are not copied: macOS's openrsync stores them as ._
# files beside each file, and Finder tags and download flags don't matter here.
opts=(--delete --exclude=/.deleted --exclude=/.last-sync)

# Find what the copy would delete or overwrite. openrsync skips deletions silently when
# given --backup, so the old copies are moved aside here instead. Stray ._ files are just
# deleted.
old=()
while IFS= read -r line; do
  case "$line" in
    ('*deleting '*) p="${line#\*deleting }"; p="${p#"${p%%[! ]*}"}"
                    [[ "$p" == */ || "${p:t}" == ._* ]] || old+=("$p") ;;  # folders go once empty
    ('>f'*) p="${line#* }"
            [[ -e "$dest/$p" ]] && old+=("$p") ;;       # a changed file; new ones have no old copy
  esac
done < <(rsync -aH "${opts[@]}" --dry-run --itemize-changes "$src/" "$dest/")

if (( dry )); then
  rsync -aH "${opts[@]}" --dry-run --stats "$src/" "$dest/" | grep -E '^Number of files|^Total transferred'
  echo "==> ${#old} old copies would move to $dest/.deleted"
  (( ${#old} )) && printf '    %s\n' "${old[@]:0:20}"
  (( ${#old} > 20 )) && echo "    …and $(( ${#old} - 20 )) more"
  exit 0
fi

mkdir -p "$dest"
if (( ${#old} )); then
  bk="$dest/.deleted/$(date +%Y-%m-%d-%H%M%S)"
  echo "==> moving ${#old} old copies to $bk"
  for p in "${old[@]}"; do
    mkdir -p "$bk/${p:h}"
    mv "$dest/$p" "$bk/$p"
  done
fi

echo "==> copying $src to $dest"
rsync -aH "${opts[@]}" --stats "$src/" "$dest/"
touch "$marker"
echo "==> done"
