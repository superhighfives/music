#!/bin/zsh
# Keep the music library on the Mini and its copy on a drive in step, one way at a time.
# Usage: zsh setup/scripts/sync-music.sh [--dry-run] [--force] push|pull [volume]
#
#   sync-music.sh push   copies ~/Music/Production to /Volumes/Production/Production
#   sync-music.sh pull   copies /Volumes/Production/Production back to ~/Music/Production
#
# The Mini is the base. Push before taking the drive away (it is also the backup); pull
# when it comes back with work from another computer. A sync mirrors: afterwards the side
# it copies to matches the other exactly, so files deleted on one side are deleted on the
# other. Only the drive's Production folder is synced; nothing else on the drive is
# touched. Pass a volume name to use a drive with another name.
#
# The drive remembers when it was last synced (Production/.last-sync). A push stops if the drive
# has changed since then, and a pull stops if the Mini has: sync the other way first, or
# pass --force to overwrite those changes. --dry-run lists what would change.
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
(( $# == 1 || $# == 2 )) && [[ "$1" == (push|pull) ]] || { sed -n '3,6p' "$0" | sed 's/^# \{0,1\}//' >&2; exit 2; }
direction="$1" volume="${2:-Production}"

# A path is a volume only if something is mounted there: an unplugged drive can leave an
# empty folder at /Volumes/<name>, and copying into it would fill the boot disk.
mounted() { [[ "$(df "/Volumes/$1" 2>/dev/null | awk 'NR==2 {print $NF}')" == "/Volumes/$1" ]]; }
mounted "$volume" || { echo "error: /Volumes/$volume is not a mounted volume" >&2; exit 1; }

library="${MUSIC_SRC:-$HOME/Music/Production}"
drive="/Volumes/$volume/Production"
marker="$drive/.last-sync"
if [[ $direction == push ]]; then src="$library" dest="$drive"; else src="$drive" dest="$library"; fi

# Copying from an empty or missing folder with --delete would empty the destination.
[[ -d "$src" && -n "$(ls -A "$src" | grep -v -E '^\.(last-sync|DS_Store)$')" ]] ||
  { echo "error: $src is missing or empty" >&2; exit 1; }

# Has the side about to be overwritten changed since the last sync? Finder's .DS_Store
# files change just from browsing, so they don't count.
if [[ -e "$marker" ]] && (( ! force )); then
  changed=("${(@f)$(find "$dest" -type f -newer "$marker" ! -name .DS_Store \
    ! -path "$marker" 2>/dev/null)}")
  changed=(${changed:#})
  if (( ${#changed} )); then
    other=$([[ $direction == push ]] && echo pull || echo push)
    echo "error: $dest has ${#changed} files changed since the last sync, for example:" >&2
    printf '    %s\n' "${changed[@]:0:5}" >&2
    echo "  $other first to keep them, or rerun with --force to overwrite them" >&2
    exit 1
  fi
fi

# .last-sync is excluded so the marker stays on the drive. Extended attributes (-E) are
# not copied: macOS's openrsync stores them as ._ files beside each file, and Finder tags
# and download flags don't matter here.
opts=(--delete --exclude=/.last-sync)

if (( dry )); then
  rsync -aH "${opts[@]}" --dry-run --itemize-changes "$src/" "$dest/" |
    grep -v -E '^\.d|/\._' | sed 's/^\*deleting /  delete  /; s/^>f+++*[^ ]* /  new     /; s/^>f[^ ]* /  change  /; s/^cd+*[^ ]* /  folder  /'
  exit 0
fi

mkdir -p "$dest"
echo "==> mirroring $src to $dest"
rsync -aH "${opts[@]}" --stats "$src/" "$dest/" | grep -E '^Number of (files|deleted)|^Total transferred' || true
touch "$marker"
echo "==> done"
