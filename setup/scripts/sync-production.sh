#!/bin/zsh
# Keep the music library on the Mini and its copy on a drive in step, one way at a time.
# Usage: zsh setup/scripts/sync-production.sh [--dry-run] [--yes] [--force] push|pull [volume]
#
#   sync-production.sh push   copies ~/Music/Production to /Volumes/Music/Production
#   sync-production.sh pull   copies /Volumes/Music/Production back to ~/Music/Production
#
# The Mini is the base. Push before taking the drive away (it is also the backup); pull
# when it comes back with work from another computer. A sync mirrors: afterwards the side
# it copies to matches the other exactly, so files deleted on one side are deleted on the
# other. Only the drive's Production folder is synced; nothing else on the drive is
# touched. Pass a volume name to use a drive with another name.
#
# The drive remembers when it was last synced (Production/.last-sync). A push stops if the drive
# has changed since then, and a pull stops if the Mini has: sync the other way first, or
# pass --force to overwrite those changes. A sync shows what it will do and asks first;
# --yes skips the question. --dry-run lists every change and stops.
# MUSIC_SRC overrides the library, ~/Music/Production.
set -euo pipefail
dry=0 force=0 yes=0
while [[ "${1:-}" == --* ]]; do
  case "$1" in
    (--dry-run) dry=1 ;;
    (--force) force=1 ;;
    (--yes) yes=1 ;;
    (*) echo "error: unknown option $1" >&2; exit 2 ;;
  esac
  shift
done
(( $# == 1 || $# == 2 )) && [[ "$1" == (push|pull) ]] || { sed -n '3,6p' "$0" | sed 's/^# \{0,1\}//' >&2; exit 2; }
direction="$1" volume="${2:-Music}"

# A path is a volume only if something is mounted there: an unplugged drive can leave an
# empty folder at /Volumes/<name>, and copying into it would fill the boot disk.
mounted() { [[ "$(df "/Volumes/$1" 2>/dev/null | awk 'NR==2 {print $NF}')" == "/Volumes/$1" ]]; }

# Run a command, showing a spinner and a message on the terminal until it finishes. Its
# output comes out afterwards, as usual. Without a terminal, it just runs the command.
spin() {
  local msg="$1"; shift
  [[ -t 2 ]] || { "$@"; return; }
  local out=$(mktemp) frames=(⠋ ⠙ ⠹ ⠸ ⠼ ⠴ ⠦ ⠧ ⠇ ⠏) i=0 pid rc=0
  # A line wider than the terminal wraps, and \r then only returns to its last row, so
  # each frame would leave a copy behind. Cut the message to fit.
  local width=$(( ${COLUMNS:-$(tput cols 2>/dev/null || echo 80)} - 3 ))
  (( ${#msg} > width )) && msg="${msg[1,width-1]}…"
  "$@" > "$out" &
  pid=$!
  while kill -0 $pid 2>/dev/null; do
    printf '\r\033[K%s %s' "${frames[i++ % ${#frames} + 1]}" "$msg" >&2
    sleep 0.1
  done
  wait $pid || rc=$?
  printf '\r\033[K' >&2
  /bin/cat "$out"; rm -f "$out"
  return $rc
}
mounted "$volume" || { echo "error: /Volumes/$volume is not a mounted volume" >&2; exit 1; }

library="${MUSIC_SRC:-$HOME/Music/Production}"
drive="/Volumes/$volume/Production"
marker="$drive/.last-sync"

# On a computer that uses the drive as its library (the Air), ~/Music/Production is a link
# to the drive. There's nothing to sync: it would compare the drive with itself.
if [[ -e "$library" && "${library:A}" == "${drive:A}" ]]; then
  echo "This computer's ${library/#$HOME/~} is the drive itself, so there's nothing to sync here." >&2
  echo "Sync from the Mini: plug the drive in there and run push or pull." >&2
  exit 1
fi
if [[ $direction == push ]]; then src="$library" dest="$drive"; else src="$drive" dest="$library"; fi

# Copying from an empty or missing folder with --delete would empty the destination.
[[ -d "$src" && -n "$(ls -A "$src" | grep -v -E '^\.(last-sync|DS_Store)$')" ]] ||
  { echo "error: $src is missing or empty" >&2; exit 1; }

# Has the side about to be overwritten changed since the last sync? Finder's .DS_Store
# files change just from browsing, so they don't count.
if [[ -e "$marker" ]] && (( ! force )); then
  changed=("${(@f)$(spin "Checking $([[ $direction == push ]] && echo the drive || echo the Mini) for unsynced changes…" \
    find "$dest" -type f -newer "$marker" ! -name .DS_Store \
    ! -path "$marker" || true)}")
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

# What the sync would do, one line per file: new, change or delete. Folders, Finder's
# .DS_Store files and stray ._ files aren't worth listing.
changes=()
while IFS= read -r line; do
  case "$line" in
    (*/._*|*.DS_Store) ;;
    ('*deleting '*) p="${line#\*deleting }"; p="${p#"${p%%[! ]*}"}"
                    [[ "$p" == */ ]] || changes+=("delete  $p") ;;
    ('>f'*) p="${line#* }"     # openrsync marks some new files as changed, so check
            [[ -e "$dest/$p" ]] && changes+=("change  $p") || changes+=("new     $p") ;;
  esac
done < <(spin "Comparing the Mini and the drive…" \
  rsync -aH "${opts[@]}" --dry-run --itemize-changes "$src/" "$dest/")
count() { print -l -- "${changes[@]}" | grep -c "^$1 " || true; }

# One line per change: + new, ~ changed, − deleted.
show() {
  local c
  for c in "$@"; do
    case "$c" in
      (new*) print -r -- "    + ${c#new     }" ;;
      (change*) print -r -- "    ~ ${c#change  }" ;;
      (delete*) print -r -- "    − ${c#delete  }" ;;
    esac
  done
}

if (( dry )); then
  (( ${#changes} )) && show "${changes[@]}" || echo "  nothing to change"
  exit 0
fi

where=$([[ $direction == push ]] && echo "on the drive" || echo "on the Mini")
echo "${(C)direction} ${src/#$HOME/~} → ${dest/#$HOME/~}"
if (( ! ${#changes} )); then
  echo "  already in step: nothing to change"
  touch "$marker"
  exit 0
fi
echo "  $(count new) new, $(count change) changed, $(count delete) deleted $where"
show "${changes[@]:0:15}"
(( ${#changes} > 15 )) && echo "    …and $(( ${#changes} - 15 )) more (--dry-run lists them all)"
if (( ! yes )); then
  [[ -t 0 ]] || { echo "error: no terminal to confirm; rerun with --yes" >&2; exit 1; }
  read -q "reply?Continue? [y/N] " || { echo; echo "Stopped. Nothing changed."; exit 1; }
  echo
fi

mkdir -p "$dest"
spin "${(C)direction}ing ${#changes} changes…" rsync -aH "${opts[@]}" "$src/" "$dest/"
touch "$marker"
echo "==> done"
