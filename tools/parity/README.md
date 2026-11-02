# Parity checks

`dash-delivery` reproduces [dashdelivery.co.zw](https://dashdelivery.co.zw/) pixel for pixel, and the
live site is the spec. This folder is how a change is proven not to break that. It is not part of the
app: nothing under `src/` imports it, and the build ignores it.

You need a dev server (`npm run dev`, on **localhost:8080** unless the port was taken) and the
[`agent-browser`](https://www.npmjs.com/package/agent-browser) CLI on your PATH. Both sides are captured
through the same CLI so the comparison is apples to apples. If Vite moved ports, point the harness at it
with `DASH_LOCAL_URL=http://localhost:8081 ./capture.sh`.

## Running a check

```sh
cd tools/parity
./capture.sh 1440 900          # writes out/live-*.png and out/local-*.png
./capture.sh 390 844
node compare.mjs out/live-home-1440.png out/local-home-1440.png --rows
```

`capture.sh` holds a lock in `out/.lock` so two runs cannot share the same two browser sessions, and it
refuses to shoot a page that has not finished loading — a half-loaded page photographs as thousands of
differences and looks like a defect. It also re-checks the viewport after navigating: both heroes are
`min-h-screen`, so a session that quietly keeps its default window height photographs a page 50-odd
pixels short and misaligns every row under the fold.

`compare.mjs` exits non-zero when anything exceeds the threshold, so a full pass can be chained:

```sh
./capture.sh 1440 900 &&
node compare.mjs out/live-home-1440.png      out/local-home-1440.png &&
node compare.mjs out/live-services-1440.png  out/local-services-1440.png &&
node compare.mjs out/live-about-us-1440.png  out/local-about-us-1440.png
```

Two flags matter in practice:

- `--offset=N --from=Y` compares live row `y` against local row `y-N`. `/services` at 390px needs
  `--offset=32 --from=1520`: the dots row under the mobile carousel was removed on purpose, so
  everything below it sits 32px higher locally. Without the offset a raw diff of that page always
  fails, and so does a comparison started above row 1520, which re-includes the deleted dots.
- `--rows` groups differences into bands. A band that is one photo tall is a decode artefact; a band
  that spans every text row on the page is a real defect.

`diffmap.mjs` renders a region as a black-and-white difference picture when you would rather look
than read, and `crop.mjs` cuts the same region out of one image so you can see what is actually there:

```sh
node diffmap.mjs out/live-home-1440.png out/local-home-1440.png 300 372 930 396 --scale=3 --out=hero.png
node crop.mjs out/live-home-1440.png hero.png 300 372 630 24 --scale=2
```

`probe.sh` answers "what does the browser actually think this page is?" when the pixels disagree and
the CSS looks identical. `./probe.sh local text-metrics` on both sides is the fast one: if the advance
widths differ, the two pages are loading different webfont builds and nothing in the repo is at fault.

## What a passing run looks like

Threshold 8/255, measured 2026-11-01:

| route       | 1440×900             | 390×844                           |
| ----------- | -------------------- | --------------------------------- |
| `/`         | 0 px                 | 0 px                              |
| `/services` | 117 px, none over 15 | 0 px at `--offset=32 --from=1520` |
| `/about-us` | 69 px, none over 18  | 6 px, none over 14                |

The leftovers are all inside photographs. They are accepted, not unresolved — see the first entry
below. Anything at or under 18/255 confined to a photo is the same phenomenon; a new band on text,
or a delta over ~20, is not, and should be chased.

## Three things that produce differences that are not defects

**JPEG decode path.** The image bytes are identical (`md5sum` the live URL against `public/`), the
element rects and computed styles are identical, yet a few dozen pixels inside one photo differ by up
to ~18/255. Vite answers with `no-cache` plus a weak ETag, so Chromium re-decodes the file; Vercel
serves it warm. The decoder is not bit-identical between the two paths. These survive a same-browser
comparison, which is what distinguishes them from the next entry.

**Cross-session rasterisation.** Each `agent-browser` session has its own stable glyph state. The same
URL shot in two sessions can differ by a handful of ≤15-level pixels along glyph edges. Repeated
captures inside one session are byte-identical, so re-shoot one side and diff it against itself to
rule this out, or shoot both URLs in a single session and compare those.

**A stale webfont build.** Google Fonts serves different Inter files over time for the same `css2`
URL (`/s/inter/vNN/<hash>.woff2` and `/l/font?kit=<long>.woff2` have both been seen). A session that
lives for days caches one build while a freshly started session fetches the other, and the two differ
in hinting. The signature is dozens of chromatic, single-channel deltas sitting exactly on text rows
across every page, with geometry and computed styles matching. It is not cleared by comparing inside
one session, because both pages read the same poisoned cache entry. `capture.sh` closes sessions
before it starts; if you are driving `agent-browser` by hand, run `agent-browser close --all` first.

## Reading the production markup

The live site's own HTML and stylesheet are the source of truth the markup and the Tailwind v3
compatibility pins in `src/styles.css` were derived from. They are not committed here — fetch them
into a scratch directory when you need to check what a class on the live site actually resolves to:

```sh
curl --compressed -o home.html      https://dashdelivery.co.zw/
curl --compressed -o services.html  https://dashdelivery.co.zw/services
curl --compressed -o about-us.html  https://dashdelivery.co.zw/about-us
curl -o live.css https://dashdelivery.co.zw/assets/index-Bn1Mvqc-.css
```

That last filename is a build hash and changes on every deploy of the live site; read it out of
`home.html` first.

`out/` holds screenshots. It is ignored, and there is nothing to preserve in it.
