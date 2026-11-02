#!/bin/bash
# Ask the browser what a page actually looks like when it is rendered, which is the only way to tell
# a real defect apart from a rendering artefact.
#
#   ./probe.sh <live|local> <probe> [path]
#
#   text-metrics   advance width of one string at every Inter weight, two sizes. Two pages that
#                  disagree here are loading different webfont builds, and no amount of CSS
#                  reading will explain the pixel diff you are chasing.
#   geometry       leaf text elements with float rects and computed font, for a row band
#                  (./probe.sh local geometry "" 372 396 — path, then y0 y1).
#   head           every meta/link/script tag in the head, as the DOM reports it.
#
# A path is passed through to the side's base URL, so "" is the home page and "services" is
# /services. Omit it to probe whatever the session already has open.
set -euo pipefail

side="${1:?usage: probe.sh <live|local> <probe> [path]}"
probe="${2:?usage: probe.sh <live|local> <probe> [path]}"
path="${3-}"

if [ "$side" = live ]; then base="https://dashdelivery.co.zw"; else base="${DASH_LOCAL_URL:-http://localhost:8080}"; fi
[ "$#" -gt 2 ] && agent-browser --session "$side" open "$base/$path" >/dev/null 2>&1 && sleep 5

case "$probe" in
  text-metrics)
    js='(function(){var s="Handled by us, starting from just $3 per delivery 01 02 03";var o=[];[300,400,500,600,700].forEach(function(w){[18,40].forEach(function(px){var el=document.createElement("span");el.style.cssText="position:fixed;left:-9999px;font:"+w+" "+px+"px Inter;white-space:pre";el.textContent=s;document.body.appendChild(el);o.push(w+"/"+px+"="+el.getBoundingClientRect().width.toFixed(3));el.remove();});});return o.join(" ");})()'
    ;;
  geometry)
    y0="${4:-0}"
    y1="${5:-99999}"
    js="(function(){var out=[];document.querySelectorAll(\"*\").forEach(function(e){if(e.children.length||!e.textContent.trim())return;var r=e.getBoundingClientRect();if(r.bottom<$y0||r.top>$y1)return;var c=getComputedStyle(e);out.push([e.tagName,JSON.stringify(e.textContent.trim().slice(0,32)),\"x\"+r.x,\"y\"+r.y,\"w\"+r.width,\"h\"+r.height,c.fontFamily.split(\",\")[0]+\" \"+c.fontWeight+\" \"+c.fontSize+\"/\"+c.lineHeight,c.letterSpacing].join(\" | \"));});return out.join(\"\\n\");})()"
    ;;
  head)
    js='(function(){var out=[];document.head.querySelectorAll("title,meta,link,script[type]").forEach(function(e){out.push(e.outerHTML);});return out.join("\n");})()'
    ;;
  *)
    echo "unknown probe: $probe" >&2
    exit 2
    ;;
esac

# agent-browser hands back a JSON string literal, so unescape it before printing.
agent-browser --session "$side" eval "$js" | sed 's/\\n/\n/g; s/\\"/"/g; s/^"//; s/"$//'
