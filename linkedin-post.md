🎮 FUD RUN — Next.js Port of a Crypto Endless Runner

I've been porting FUD RUN, a crypto-themed endless runner, to Next.js 14 (App Router) + React 18 + TypeScript.

The concept: Dodge FUD posts, barriers, and whale waves while stacking BTC or ETH across market cycles — from Crypto Winter to Euphoria. Use Arrow keys / A-D to dodge lanes, Space to jump, and E for Diamond Hands when charged.

Tech stack: Next.js 14 (App Router) · React 18 · TypeScript (strict) · Tailwind CSS (utilities only) · Canvas 2D · Web Audio API

Key build decisions:
- Canvas 2D only — no Three.js, no sprite runtime — for pixel-parity with the reference implementation
- Fixed 120 Hz timestep — the game loop runs imperatively; React only renders the HUD, so there's no per-frame reconciliation cost
- Identical DOM structure — same ids/class names so the original stylesheet applies unchanged
- Synthesised SFX via Web Audio API — no audio files at all
- EN/FR i18n, localStorage persistence, and prefers-reduced-motion support

Two entry points: / serves the reference mirror verbatim, /port is the React app.

Check it out: https://github.com/RODRIGO/fudrun-next (MIT licensed — educational port; original assets belong to their creators)

#NextJS #React #TypeScript #GameDev #Canvas #WebAudio #Crypto #OpenSource #WebDevelopment #Portfolio
