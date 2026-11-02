#!/bin/bash
# Full-page screenshots of all three routes on both sides, sized for direct comparison:
#
#   ./capture.sh [width] [height]        # defaults to 1440 900
#
# Images land in out/ as {live,local}-{home,services,about-us}-{width}.png. The dev server is
# http://localhost:8080 unless DASH_LOCAL_URL says otherwise (Vite moves when the port is taken).
#
# Four things here are load-bearing:
#
# 1. Every page is captured in its own browser session and the session is closed afterwards. Google
#    Fonts serves different Inter builds over time for the same css2 URL and a session keeps its HTTP
#    cache, so a long-lived one can photograph half the pages in one font build and half in another.
#    That reads as hundreds of differences on text rows and is not a defect. Short-lived sessions also
#    keep two runs from sharing a browser, which destroys both sets of captures.
# 2. A capture waits for document.fonts and for every image to stop loading. A page shot mid font
#    swap, or with an image that has not painted, photographs as thousands of differences: the nav
#    logo goes blank, or the about-us hero collapses and shifts everything below it.
# 3. A page that will not load is an error, not a screenshot. The script exits non-zero and names the
#    page rather than writing an image of about:blank.
# 4. The viewport is re-checked after navigation. A session that silently keeps its default window
#    height photographs a `min-h-screen` hero 50-odd pixels short, which shifts every row under it
#    and reads as a fifth of the page differing.
set -euo pipefail
cd "$(dirname "$0")/../.."

W="${1:-1440}"
H="${2:-900}"
OUT="tools/parity/out"
LOCAL="${DASH_LOCAL_URL:-http://localhost:8080}"
AB_OUT=$(mktemp)
mkdir -p "$OUT"

# Kill CSS animations, SVG SMIL timers and the services marquee, then rewind the scroll position,
# so the two renders are comparable pixel for pixel.
FREEZE='(function(){var s=document.createElement("style");s.textContent="*,*::before,*::after{animation:none !important;transition:none !important}";document.head.appendChild(s);document.querySelectorAll("svg").forEach(function(g){if(g.pauseAnimations)g.pauseAnimations();});document.querySelectorAll("animateMotion,animate,animateTransform").forEach(function(a){a.remove();});document.querySelectorAll(".carousel-transform").forEach(function(el){el.style.transform="translateX(0%)";});window.scrollTo(0,0);return "frozen";})()'

# An image with complete=false is still in flight. A broken one is complete with no intrinsic size,
# which is a real 404 rather than a race, so it does not hold the capture open.
READY='(function(){var loading=[].filter.call(document.images,function(i){return !i.complete;}).length;return document.readyState==="complete"&&document.fonts.status==="loaded"&&loading===0;})()'

HREF='(function(){return location.href;})()'

SIZE='(function(){return window.innerWidth+"x"+window.innerHeight;})()'

INFO='(function(){var imgs=[].slice.call(document.images);var loading=imgs.filter(function(i){return !i.complete;}).length;var broken=imgs.filter(function(i){return i.complete&&i.naturalWidth===0;}).map(function(i){return i.currentSrc||i.src;});return "h="+document.body.scrollHeight+" imgs="+imgs.length+" loading="+loading+" fonts="+document.fonts.status+(broken.length?" broken="+broken.join(" "):"");})()'

# Run the CLI and hand back its stdout. The result goes through a file rather than a command
# substitution because agent-browser detaches a daemon that inherits the caller's descriptors: on a
# pipe that pipe never closes, and the substitution waits for a writer that has already finished.
#
# The first call for a session starts that daemon, and the CLI sometimes loses the race against
# itself and asks to be retried, so every call gets a second attempt before it counts as a failure.
ab() {
  local attempt
  for attempt in 1 2; do
    if agent-browser "$@" >"$AB_OUT"; then
      cat "$AB_OUT"
      return 0
    fi
    sleep 2
  done
  echo "error: agent-browser $* failed" >&2
  return 1
}

# Two runs would overwrite each other's images, so the first to make the directory owns the name. A
# run killed outright cannot clean up, so a lock with no live pid behind it is adopted.
LOCK="$OUT/.lock"
if ! mkdir "$LOCK" 2>/dev/null; then
  owner=$(cat "$LOCK/pid" 2>/dev/null || true)
  if [ -z "$owner" ] || ! kill -0 "$owner" 2>/dev/null; then
    echo "warning: adopting the lock left by run ${owner:-unknown}" >&2
    rm -rf "$LOCK"
    mkdir "$LOCK"
  else
    echo "error: another capture is running ($LOCK exists)" >&2
    exit 1
  fi
fi
echo "$$" >"$LOCK/pid"
trap 'rm -f "$AB_OUT"; rm -rf "$LOCK"' EXIT

# One route, one side, one image. Echoes the page status it captured, so the log carries the height
# and any image that never arrived; compare.mjs reports the same height when the two files disagree.
#
# Each step is checked by hand rather than left to `set -e`, because the caller runs this inside a
# command substitution in an || list, where errexit is suspended — a failed navigation would
# otherwise fall through and photograph about:blank as if it were the page.
capture_page() {
  local side="$1" page="$2" dest="$3"
  local session="$side-$page"
  local path="$page"
  [ "$page" = home ] && path=""
  local url="$LOCAL/$path"
  [ "$side" = live ] && url="https://dashdelivery.co.zw/$path"

  ab --session "$session" set viewport "$W" "$H" >/dev/null || return 1

  # A call that arrives while the session's daemon is still starting can report success without
  # navigating, so the address is confirmed and the navigation re-issued until the browser agrees.
  local where="" attempt
  for attempt in 1 2 3; do
    ab --session "$session" open "$url" >/dev/null || return 1
    sleep 2
    where=$(ab --session "$session" eval "$HREF") || where=""
    [ "$where" = "\"$url\"" ] && break
  done
  if [ "$where" != "\"$url\"" ]; then
    echo "error: $side/$page is showing $where instead of $url" >&2
    agent-browser --session "$session" close >/dev/null 2>&1 || true
    return 1
  fi

  # A `min-h-screen` hero is exactly as tall as the viewport, so a session that still has its
  # default window measures a page 50-odd pixels short and misaligns every row below the fold. The
  # viewport is confirmed, re-requested and waited on just like the address above.
  local size=""
  for attempt in 1 2 3; do
    size=$(ab --session "$session" eval "$SIZE") || size=""
    [ "$size" = "\"${W}x${H}\"" ] && break
    ab --session "$session" set viewport "$W" "$H" >/dev/null || return 1
    sleep 2
  done
  if [ "$size" != "\"${W}x${H}\"" ]; then
    echo "error: $side/$page viewport is $size, expected ${W}x${H}" >&2
    agent-browser --session "$session" close >/dev/null 2>&1 || true
    return 1
  fi

  local ready=""
  for _ in $(seq 1 20); do
    sleep 2
    ready=$(ab --session "$session" eval "$READY") || ready=""
    [ "$ready" = "true" ] && break
  done
  if [ "$ready" != "true" ]; then
    echo "error: $side/$page never finished loading" >&2
    agent-browser --session "$session" close >/dev/null 2>&1 || true
    return 1
  fi

  ab --session "$session" eval "$FREEZE" >/dev/null || return 1
  ab --session "$session" screenshot --full "$dest" >/dev/null || return 1
  local info
  info=$(ab --session "$session" eval "$INFO" | tr -d '"') || info=""
  agent-browser --session "$session" close >/dev/null 2>&1 || true
  printf '%s' "$info"
}

for path in "" services about-us; do
  page=${path:-home}
  for side in live local; do
    dest="$OUT/${side}-${page}-${W}.png"
    info=$(capture_page "$side" "$page" "$dest") || {
      echo "error: $side/$page was not captured" >&2
      exit 1
    }
    echo "captured $dest ($info)"
  done
done
