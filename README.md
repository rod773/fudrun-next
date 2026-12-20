# FUD RUN — Next.js Port

A Next.js (App Router) port of **FUD RUN**, a crypto-themed endless runner: dodge the
FUD, stack BTC or ETH, and survive the market cycle.

Everything below is **the prompt that creates this project** — one block, self-contained,
in the order the work actually happened. Give it to an agent and it should reproduce the
repository.

---

## The prompt

> Build a **Next.js 14 (App Router) + React 18 + TypeScript (strict)** clone of a
> crypto-themed endless runner called **FUD RUN**, aiming for visual and behavioural
> parity with a reference implementation. Use **yarn**.
>
> ### 1. Two entry points
>
> Serve two independent routes with no middleware between them:
>
> - **`/`** — a *static mirror*. `app/route.ts` reads `public/index.html` and returns it
>   verbatim as `text/html`. Do not rewrite, do not redirect (a middleware rewrite+redirect
>   approach can loop on itself — avoid it).
> - **`/port`** — the React/TypeScript port, rendered by `app/port/page.tsx` wrapping
>   `<GameProvider><GameScene/></GameProvider>`.
>
> The mirror's markup uses **relative** URLs (`game.css`, `art.js`, `film/again.mp4`), so
> it must sit directly in `public/` — not in a subdirectory — for those to resolve at the
> site root. Do not keep a duplicate copy under `public/clone/`.
>
> ### 2. Styling strategy
>
> - `public/game.css` is the reference stylesheet. Link it from `app/layout.tsx` as
>   `<link rel="stylesheet" href="/game.css?v=7">`.
> - `app/globals.css` keeps **only Tailwind's utility layer**. Exclude Tailwind's
>   preflight/base reset entirely so it can never override the game styles.
> - Load `game.css` **last** in the document so it wins any cascade tie.
> - `game.css` is the single source of truth for every visual rule.
>
> ### 3. DOM parity
>
> React components must reproduce the reference markup with **identical ids and class
> names** — `#bar`, `#intro`, `.introText`, `.chooseRow`, `#veil`, `#card`, `#guide`,
> `#gasDialog`, `#hud`, `#scoreImage`, `#creator` — so every selector in `game.css`
> applies unchanged with no rewrites.
>
> `GameProvider` writes two attributes onto `<body>`, exactly like the original:
> `data-scene` (`menu` / `play` / `over` / `help`) and `data-asset` (`BTC` / `ETH`).
> The stylesheet keys whole-screen visibility off these (hide the HUD in the menu, widen
> the result card, hide the pause chip, tint the stash). React owns the state, CSS
> consumes the same attribute — two consumers, one source of truth.
>
> ### 4. Game loop and runtime
>
> A **fixed 120 Hz accumulator** simulation driven by `requestAnimationFrame`:
> accumulate Δt → advance in fixed 1/120 s slices → engine update → paint canvas → React
> HUD re-render from the same tick.
>
> Fixed timestep is mandatory: a variable `deltaTime` would make gravity frame-rate
> dependent (a 144 Hz display would outpace a 60 Hz one). React must **not** drive the
> game — it only renders the HUD. Paint the canvas imperatively inside the loop and never
> let React re-create it, so there is no per-frame reconciliation cost.
>
> One input layer feeds both schemes: keyboard (← → / A D dodge, Space / ↑ / W jump,
> E for Diamond Hands) and touch (swipe to dodge, tap to jump), writing to the same
> lane/jump intent the physics reads.
>
> ### 5. Engine — `components/game/engine/`
>
> Pure TypeScript, **no React and no DOM imports**:
>
> | Module | Responsibility |
> | --- | --- |
> | `score.ts` | Distance, sats, multiplier accumulation; stage names; formatters |
> | `runner.ts` | Lane movement + jump physics (gravity arc, landing, invincibility window) |
> | `obstacles.ts` | Procedural spawning, despawning, **world-distance** collision |
> | `cycle.ts` | Market-cycle stages and distance thresholds (CRYPTO WINTER → EUPHORIA) |
> | `audio.ts` | Synthesised SFX via Web Audio API — no audio files at all |
>
> Collision must be checked against **cumulative distance travelled**, not pixel overlap
> and not this frame's movement — that is what prevents tunneling through an obstacle on
> a slow frame. Obstacles record the world position at which they spawned.
>
> Obstacle patterns are generated from stage and distance (FUD posts, barriers, beams,
> whale waves, coin clusters) plus a Diamond Hands power-up, so runs differ but stay
> beatable. Synthesise every sound from oscillators and envelopes — vary pitch/duration
> per event so repeats don't grate.
>
> ### 6. Art — `components/game/art/`
>
> Everything drawn with **Canvas 2D**. No Three.js, no sprite runtime, no image-editing
> step in the build. (shadcn/cannon/three were considered and rejected — a 3D layer moves
> the port *further* from parity, since the reference is plain Canvas 2D.)
>
> - `drawRunner.ts` — the runner built procedurally from primitives (body, face, arms,
>   legs, cape), usable when a sprite frame is missing.
> - `spriteRunner.ts` — the same runner from sprite sheets: `runner.webp` for the run
>   cycle, `film/back.webp` for jumps and landings. This is what makes it look identical
>   rather than merely similar.
> - `idle.ts` — the landing-page hero, a port of `idle.js`:
>   - 32-frame body bob sampled from `bodies.webp` (breathing idle)
>   - gaze layer from `faces.webp` that tracks the cursor
>   - ring platform drawn with `scale(1, .194)` — squashed vertically to fake a
>     ground-plane ellipse without a 3D transform
>   - layout computed through `Road.home()` so it sits correctly at any viewport
>   - honours `prefers-reduced-motion` (bob and gaze stop)
> - `sprites.ts` — procedural obstacles, coins, UI glyphs.
> - `ref/scene.ts` — port of `road.scene()`: sky/track painting, obstacle pass, HUD pass.
> - `ref/art.ts` — port of `art.js`: gradients, glows, city, tweets, coins.
>
> Play scene composites a **sky** layer (gradient, city, parallax) beneath a **track**
> layer (road markings, lanes, obstacles, coins, runner), so the background parallaxes at
> a different rate without repainting the world each frame.
>
> ### 7. Scenes
>
> | Scene | Contents |
> | --- | --- |
> | **Menu** | Wordmark, tagline, BTC/ETH token picker, daily challenge button, gold PLAY, How to play, control hints, Tip ETH dialog, top bar (brand, best score, EN/FR, sound, fullscreen, pause) |
> | **Play** | Two-layer canvas, 3-lane dodging, jumping, procedural obstacles, HUD, Diamond Hands indicator, stage banner announcements |
> | **Help** | "How to play" card (`#veil`/`#card`/`#guide`) with the reference's six tips, translated |
> | **Over** | Game-over card with verdict, share card painted onto `#scoreImage`, stats, action grid (Play Again / Restart / Menu / Post / Save card) |
>
> On game over, paint the score card **directly onto `#scoreImage`** — fonts, gradient,
> stats, verdict — reproducing the reference layout in original code, downloadable as PNG.
>
> ### 8. UI components — `components/game/ui/`
>
> `icons.tsx` (inline components + `IconDefs` `<symbol>` sprite), `TopBar.tsx`,
> `HUD.tsx` (portrait, hearts, distance, stage, goal bar, cycle sparkline, stash,
> charge, banner), `ControlsHints.tsx`, `TokenPicker.tsx` (`#btc`/`#eth`,
> `aria-pressed`), `TipDialog.tsx` (`<dialog id="gasDialog">` with a QR),
> `PowerIndicator.tsx`.
>
> ### 9. Supporting systems
>
> - **i18n** — `lib/i18n.ts` holds an EN/FR dictionary and `tr()`. The `EN` chip in the
>   top bar toggles it; menu, help, hints and result copy follow. Substitute the `UNIT`
>   placeholder with the active ticker in lowercase.
> - **Persistence** — `localStorage` under a `fudrun.` prefix: best score, language, mute
>   state, chosen token.
> - **Path alias** — `@/*` → project root in `tsconfig.json`.
> - **a11y** — real `<dialog>` with `role="dialog"` and `aria-modal`; focus management via
>   `showModal()` (which also gives the native backdrop dim and blur); `aria-haspopup` on
>   the tip trigger; safe-area-aware layout; `prefers-reduced-motion` respected by both
>   the stylesheet and `idle.ts`.
>
> ### 10. Assets — `public/`
>
> Everything the code references lives in `public/`, served from the site root. Mirror
> fonts, images and video from the reference so the port renders identically offline.
>
> - `index.html` — the reference markup, served verbatim at `/`
> - the reference's scripts: `art.js`, `engine.js`, `idle.js`, `cinema.js`, `market.js`,
>   `raids.js`, `views.js`, `path.js`, `rush.js`, `road.js`, `score.js`, `tour.js`,
>   `game.js`
> - `game.css` — the reference stylesheet (used at both `/` and `/port`)
> - `fonts/anton.woff2`, `fonts/bc.woff2`, `fonts/space.woff2` — `@font-face` in `game.css`
> - `fudrun.svg` (menu wordmark), `icon.svg` (brand mark + favicon), `play.jpg` (OG image)
> - `eth-tips.svg` — QR code for the Tip ETH dialog, encoding tip address
>   `0x9C38D5D4dB5fE914fAf8b44FC16165756866Be92`
> - short-named icon set (`x.svg`, `play.svg`, `coin.svg`, …) — the app renders the same
>   icons as inline React components
> - sprite sheets at root: `runner.webp`, `stunt.webp`, `side_1.webp`, `side.webp`,
>   `e0–e3.webp`, `r0–r2.webp`, `glory.webp`, `grin.webp`, `pump.webp`
> - `bodies.webp`, `faces.webp` — the landing hero's body and gaze sheets
> - **`film/` — exactly 14 files:** `again.mp4`, `again.jpg`, `again.webp`,
>   `start-d.mp4`, `start-p.mp4`, `back.webp`, `side.webp`, `e0–e3.webp`, `r0–r2.webp`
>
> **Finding the `film/` files is non-trivial:** the reference serves no directory listing
> (that path 404s), so the set cannot be enumerated. Scan every reference script for the
> literal `film/` prefix and follow the string concatenation — `cinema.js` builds
> `'film/'+k+'.webp'` for `e0–e3`, `r0–r2`, `back`, `side`, and `game.js` sets
> `$('street').src='film/again.webp'`. Only three are named literally in the HTML.
> Keep `start-d.mp4` / `start-p.mp4` even though nothing references them yet — they
> belong to the un-ported cinema reel and preserve parity.
>
> ### 11. Tip dialog
>
> `TipDialog` shows the address as selectable `<code>` text plus a **scannable QR**
> (`eth-tips.svg`) and a copy button. Regenerate the QR whenever the address changes —
> an identicon/Jazzicon is *not* an acceptable substitute, because it encodes nothing a
> wallet can read and would break the tip flow. Build it with `qrcode` in a **temp
> directory** so `package.json` stays untouched, matching the original format: version 4,
> 33×33 modules, 4-module quiet zone, viewBox `0 0 41 41`, white background with a single
> `#0a081a` module path, `shape-rendering="crispEdges"`.
>
> **Verify by round-trip decode**, not by grepping the file for the address string:
> rasterise the modules into a bitmap and run it through `jsqr`, then assert the decoded
> data equals the intended address byte-for-byte. Grep only proves the string appears
> somewhere in the file — it does not prove the *code* decodes to it.
>
> ### 12. Build and verification
>
> ```bash
> yarn install      # yarn.lock is authoritative
> yarn dev          # → http://localhost:3000
> yarn build && yarn start
> ```
>
> Confirm before calling it done:
>
> - `tsc --noEmit` exits 0
> - `next build` exits 0, emitting both `/` and `/port`
> - `/port` loads all of its JS chunks
> - all 14 `film/` files present with sizes matching the origin
> - the tip QR decodes back to the intended address
>
> Wipe `.next` before rebuilding if route files were added or deleted — stale generated
> types will otherwise fail the build with `TS2307`.
>
> ### 13. Out of scope (the port only — `/` serves the reference's own code)
>
> - daily challenge / tournament dialog (button renders, inert)
> - cinema reel / launch shot (`cinema.js`: `start-*.mp4` take, `e*`/`r*` reactions) —
>   the port starts a run directly, but the menu hero *is* ported
> - risk decision screen (TAKE PROFITS vs HODL at every 1,600 m)
> - boss fights (`#boss` exists in markup, stays hidden), `#prePower`, market/raid overlays
> - reaction/stunt sprite overlays and the 2D `side` sheet
> - the reference's `share.js` renderer (the port paints its own card instead)

---

## Running it

```bash
yarn install
yarn dev      # http://localhost:3000  →  / is the mirror, /port is the React app
yarn build && yarn start
```

| Action | Desktop | Touch |
| --- | --- | --- |
| Dodge left / right | ← → or A / D | swipe left / right |
| Jump | Space, ↑ or W | tap |
| Use Diamond Hands | E (when charged) — | — |

## Stack

Next.js 14 (App Router) · React 18 · TypeScript (strict) · Tailwind CSS (utilities only,
no preflight) · Canvas 2D · Web Audio API · Yarn

## License

MIT — educational port of FUD RUN. Original game assets, design and branding belong to
their respective creators.
