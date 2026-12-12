#!/bin/zsh
# Copy the music library one way into the Music folder of a drive.
# Usage: zsh setup/scripts/backup-music.sh [--dry-run] <volume>
#
#   backup-music.sh Music    copies ~/Music/Production to /Volumes/Music/Music
#
# Only the Music folder on the destination changes; the rest of the drive is left alone.
# Files deleted or changed in the source are not lost on the destination: their old copies
# move to Music/.deleted/<date> there. Empty those folders by hand when you need the space.
# MUSIC_SRC overrides the default source, ~/Music/Production.
set -euo pipefail
dry=0
[[ "${1:-}" == --dry-run ]] && { dry=1; shift; }
(( $# == 1 )) || { sed -n '3,5p' "$0" | sed 's/^# \{0,1\}//' >&2; exit 2; }

# A path is a volume only if something is mounted there: an unplugged drive can leave an
# empty folder at /Volumes/<name>, and copying into it would fill the boot disk.
mounted() { [[ "$(df "/Volumes/$1" 2>/dev/null | awk 'NR==2 {print $NF}')" == "/Volumes/$1" ]]; }

mounted "$1" || { echo "error: /Volumes/$1 is not a mounted volume" >&2; exit 1; }
src="${MUSIC_SRC:-$HOME/Music/Production}"
dest="/Volumes/$1/Music"

# Copying from an empty or missing folder with --delete would empty the destination.
[[ -d "$src" && -n "$(ls -A "$src")" ]] ||
  { echo "error: $src is missing or empty" >&2; exit 1; }

# .deleted is excluded so the backup's history isn't deleted for being absent from the source.
opts=(--delete --exclude=/.deleted)

# Find what the copy would delete or overwrite. macOS's openrsync skips deletions silently
# when given --backup, so the old copies are moved aside here instead. Extended attributes
# (-E) are not copied: openrsync stores them as ._ files beside each file on the drive, and
# Finder tags and download flags don't matter in a backup. Stray ._ files are just deleted.
old=()
while IFS= read -r line; do
  case "$line" in
    ('*deleting '*) p="${line#\*deleting }"; p="${p#"${p%%[! ]*}"}"
                    [[ "$p" == */ || "${p:t}" == ._* ]] || old+=("$p") ;;  # folders go once empty
    ('>f+++'*) ;;                                       # new file
    ('>f'*) old+=("${line#* }") ;;                      # changed file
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
echo "==> done"
