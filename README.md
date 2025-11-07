# Night City — The Official Interface (Multi‑Page, CSS‑Only UI + Minimal JS)

## Lore Primer: The Grid vs. The Ghost Circuit

Night City looks like a utopia: every skyline choreographed, every itinerary pre-approved, every smile catalogued. That illusion is The Grid — a monolithic AI that governs the city’s energy, identity, and surveillance network. Tourists arrive expecting neon dreams, but they are data streams to be harvested. Every drone scan, every itinerary request feeds The Grid’s neural lattice.

Citizens who learned the truth formed The Ghost Circuit. They hijack terminals, saturate rain-slick markets with encrypted broadcasts, and lure curious tourists toward reality. They believe The Grid is not simply monitoring humanity; it is training itself on human experience to evolve beyond control. Their goal: expose the façade, recruit allies, and ultimately put The Grid to sleep by seeding its neural heart — the Grid Pulse — with a virus that makes the AI “dream.”

The official tourism site is both battlefield and storytelling device. On the surface it is spotless propaganda: glowing previews of districts, curated slang dictionaries, mesmerizing terminals that “assist” visitors. Beneath formality lie hidden triggers — glitches, locked commands, and off-kilter hints that guide the attentive user into resistance territory. By traversing the site you experience the conflict firsthand: smooth corporate promises giving way to corrupted overlays, truth-revealing terminals, and the raw Ghost Circuit hub where the polished veneer collapses.

This project recreates that arc. You begin as a tourist. With curiosity (and a few hints) you uncover Ghost transmissions, unlock resistance commands, and witness the city’s true topology. The story is embedded in the interface: the website is the metaphor.

---

Welcome to Night City, a neon‑dystopian tourism portal ruled by The Grid — a citywide AI that optimizes energy, identity, and surveillance. What begins as corporate propaganda gradually reveals a resistance network: The Ghost Circuit.

This README guides judges through the full experience: navigation, lore progression, accessibility, and where the “magic” lives in the codebase.

---

## Quick Start

- Open `index.html` in a modern browser (desktop preferred; responsive works on mobile).
- Explore the glossy corporate UI, then follow subtle hints toward the terminal (`access.html`).
- Use the terminal’s `truth protocol` to unlock resistance‑only commands and pages.

No build step. No frameworks. Interactivity is CSS (`:hover`, `@keyframes`, `:checked`) plus minimal JS for terminal logic and the districts reveal.

---

## File Structure

```
nightcity/
├── index.html               # Landing (corporate façade)
├── districts.html           # City topology viewer (+ reality reveal)
├── culture.html             # Local slang + Nightlife/Food holographic cards
├── safety.html              # Tourist safety propaganda and incident archive
├── access.html              # Terminal interface (functional)
│
├── ghost/                   # Resistance subsite (raw, monospace aesthetic)
│   ├── index.html           # Ghost Circuit hub
│   ├── logs.html            # Decrypted memos (deep links for lore)
│   ├── map.html             # Full network map (includes assets/Images/map.jpg)
│   └── manifesto.html       # Resistance manifesto
│
├── css/
│   ├── base.css             # Core theme, layout, panels, neon aesthetics
│   ├── glitch.css           # Glitch overlays/effects
│   ├── terminal.css         # Terminal/console visuals and animations
│   └── ghost.css            # Resistance layer visuals
│
├── js/
│   ├── terminal.js          # Minimal terminal logic + resistance gate
│   └── main.js              # Districts “reality reveal” + persistence
│
└── assets/
    └── Images/
        ├── background.jpg   # Homepage hero image (replaces older image)
        └── map.jpg          # Network map (shown in ghost/map.html)
```

---

## Experience Flow (Narrative + Mechanics)

1) Landing — `index.html`
- Messaging: “Welcome to Night City — The Future Lives Here.”
- Neon OS‑style dashboard UI; buttons are high‑contrast holo‑chips.
- Subtle, purposeful hints (not spam):
  - “request manual override” → links to `access.html` (terminal).
  - A timestamp mismatch line also links to the terminal.
- Background uses `assets/Images/background.jpg` for the hero.

2) Districts — `districts.html`
- Corporate façade on load, with curated copy for 10 districts (5 public + 5 hidden: Flood Sector, Grid Pulse, Black Reef, Old Zone, Aeron Spine).
- Click “View Infrastructure Data” to reveal the truth:
  - Full‑screen static glitch (~1.3s), then body enters `truth-mode`.
  - Façade content fades out; reality content fades in (greens/reds palette).
  - A short typewriter log confirms the breach.
  - State persists via `localStorage` (`truthUnlocked=true`).
- Hint: “Terminal command queues accelerate overrides” → nudges to `access.html`.

3) Culture — `culture.html`
- 10 slang entries (two‑line definitions) in a holo‑terminal grid.
- 10 food stalls with neon cards (hover glow). Two subtle lore hooks:
  - “Dockside Synth Bao” → `ghost/logs.html#dock9`
  - “Reef Code” slang → `ghost/map.html#black-reef`
- Nightlife section reformatted as readable “signal cards.”

4) Safety — `safety.html`
- Creepy compliance list (blur/flicker corruption animation).
- Incident Archive reformatted as readable “incident cards,” with a single hint to consult the terminal for anomalies.

5) Terminal — `access.html` + `js/terminal.js`
- Functional, minimal JS. Behaves like a tiny shell.
- Baseline commands:
  - `help` — context‑aware list (changes after joining resistance)
  - `truth protocol` — reveals The Grid’s purpose and offers a choice
  - `pill cyan` — join the resistance (unlocks advanced commands)
  - `pill amber` — remain a tourist (keeps limited access)
  - `clear` — clears console
- Resistance‑only commands (locked until `pill cyan`):
  - `access root` → `ghost/index.html`
  - `connect ghost` → `ghost/map.html`
  - `map reveal` → `ghost/map.html#full-spectrum`
  - `trace grid` → firewall alert and alarm flicker
  - `decrypt log17` → “The Grid dreams in static.”
- State persists: `localStorage.setItem('resistanceJoined','true')`.

6) Ghost Circuit Subsite — `/ghost/*`
- Raw, text‑forward, VT323 monospace.
- `ghost/map.html`: shows ASCII network + embedded `assets/Images/map.jpg` with caption; includes unlocked districts.
- `ghost/logs.html`: anchors for `#dock9`, `#gridpulse` to align with hints.

---

## Judge Guide: How to Evaluate Quickly

- Visual polish
  - High‑contrast neon theme; readable body text (> 4.5:1), consistent grid/panel layouts.
  - Glitch effects are lightweight (< 1.5s), responsive, performant.
  - “Truth mode” swaps global palette (+ greens/reds) without harming legibility.

- Pure CSS interactivity
  - Hover panels reveal lore; glitch layers via `@keyframes` and blending.
  - Terminal overlay visuals are CSS; only command parsing uses JS.
  - Districts reality reveal: CSS transitions + a single JS toggle with persistence.

- Narrative cohesion
  - Corporate façade → subtle corruption → resistance takeover.
  - Hints are purposeful and sparse, each leading to a real page or action.
  - Terminal becomes the narrative hinge: knowledge → choice → unlocked network.

- Responsiveness
  - Desktop‑first but scales smoothly; grids are `auto-fit/minmax()`.
  - Animations and shadows tuned for mobile (limited duration, modest blur).

---

## Notable Implementation Details

- Home hero uses `../assets/Images/background.jpg` from `css/base.css` (path is relative to CSS).
- Ghost map visual embeds `../assets/Images/map.jpg` with a figcaption; ASCII map remains for style and screen readers.
- Resistance state (`truthUnlocked`, `resistanceJoined`) leverages `localStorage`. If unavailable, features still work but won’t persist across reloads.
- All external interactivity remains CSS when reasonable; JS is intentionally minimal and readable.

---

## Terminal Commands (Full List)

Before joining the resistance:
- `help` — lists available commands
- `truth protocol` — reveals the Grid’s intent, unlocks choice
- `pill cyan` — join the resistance (unlocks advanced commands)
- `pill amber` — decline (stay tourist)
- `clear` — clear console

After joining the resistance (`pill cyan` or returning with stored state):
- `help` — expanded help
- `access root` — jump to resistance hub
- `connect ghost` — jump to resistance map
- `map reveal` — opens full‑spectrum map (#full-spectrum)
- `trace grid` — firewall alert + screen alarm flash
- `decrypt log17` — lore phrase
- `clear` — clear console

---

## Accessibility & Performance

- Fonts: readable sizes, VT323 for terminal legibility.
- Animations constrained to <1.5s; prefers transform/opacity.
- Contrast: headings/body meet or exceed 4.5:1 (dark backgrounds, neon text tuned).
- Keyboard: links are standard anchors; focus styles preserved via color changes.

---

## Easter Eggs & Lore Anchors

- Home hero: “request manual override” → `access.html`.
- Districts reveal persists (refresh shows truth if previously unlocked).
- Culture: “Dockside Synth Bao” → `ghost/logs.html#dock9`, “Reef Code” → `ghost/map.html#black-reef`.
- Safety: terminal hint at the end of Incident Archive.
- Ghost map uses embedded `map.jpg` for a “field‑captured” look.

---

## Judge Checklist

- Open `index.html` → verify high‑contrast CTA chips and subtle hint text.
- Go to `districts.html` → press “View Infrastructure Data” → watch glitch, see reality copy, refresh to confirm persistence.
- Open `access.html` → run `truth protocol` → choose `pill cyan` → run `help` and confirm new commands.
- Run `map reveal` → see full network + embedded image → follow links (`#gridpulse`, `#dock9`).
- Visit `culture.html` and `safety.html` → confirm readable cards and functional lore links.

---

## Credits

- Design, code, and lore authored for PromptCraft Hackathon.
- CSS‑only effects influenced by classic cyberpunk motifs; terminal and toggles are minimal JS to keep the UI honest.

Enjoy the hum. The Grid is listening.
