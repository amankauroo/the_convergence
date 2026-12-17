<div align="center">
  <img src="./assets/convergence-logo.svg" alt="The Convergence Logo" width="84" height="84" />
  <h1>The Convergence</h1>
  <p><strong>Interactive 3D Multiverse Tree &amp; VisionQuest AI Companion — Road to <em>Avengers: Doomsday</em></strong></p>

  <p>
    <img src="https://img.shields.io/badge/Version-v1.0-b8ff6e?style=flat-square&labelColor=06211c" alt="Version 1.0" />
    <img src="https://img.shields.io/badge/Titles-97%20Films%20%26%20Series-7effc5?style=flat-square&labelColor=06211c" alt="97 Titles" />
    <img src="https://img.shields.io/badge/Continuities-20%20Timelines-f0c25b?style=flat-square&labelColor=06211c" alt="20 Timelines" />
    <img src="https://img.shields.io/badge/Characters-185%20Dossiers-38e8ff?style=flat-square&labelColor=06211c" alt="185 Characters" />
    <img src="https://img.shields.io/badge/AI%20Assistant-6%20Gemini%20Personas-ff4d6d?style=flat-square&labelColor=06211c" alt="6 AI Personas" />
    <img src="https://img.shields.io/badge/Deploy-Vercel%20Ready-ffffff?style=flat-square&labelColor=06211c" alt="Vercel Ready" />
  </p>

  <p>
    <a href="#key-features">Features</a> &middot;
    <a href="#visionquest-ai-personas">AI Personas</a> &middot;
    <a href="#archive-at-a-glance">Archive Stats</a> &middot;
    <a href="#local-development">Local Setup</a> &middot;
    <a href="#deploy-on-vercel">Deploy on Vercel</a> &middot;
    <a href="./sources.html">Sources</a> &middot;
    <a href="./legal.html">Legal &amp; Privacy</a>
  </p>
</div>

---

**The Convergence** is a web-based 3D interactive guide designed to help viewers prepare for ***Avengers: Doomsday*** (December 18, 2026). Spanning forty years of Marvel cinema and Disney+ Multiverse series (1986–2026, including *VisionQuest*), it maps how twenty separate continuities branch out of the Sacred Timeline and collide at the Doomsday Apex — paired with a personal watch-progress tracker, a 185-character encyclopedia with 3D flipping actor/costume coins, and a Gemini-powered 6-persona AI assistant.

---

## Archive at a Glance

| Category | Coverage |
| --- | --- |
| **Films &amp; Series** | **97** verified entries (79 theatrical films + 18 Disney+ Multiverse series, 100% recapped) |
| **Multiverse Topology** | **20** distinct Earths/continuities &amp; **17** clickable convergence arcs |
| **Character Encyclopedia** | **185** detailed dossiers with **35** multi-actor cross-universe coins |
| **Verified Visual Media** | **98** key art posters, **339** Wikimedia Commons CC actor portraits &amp; **174** in-character stills |
| **Lore &amp; Study Guides** | **30** glossary terms, **18** cosmic locations, **16** relics, **14** cosmic eras, **10-step** Crash Course, **12** comics runs |
| **Attribution &amp; Compliance** | **42** master bibliographic sources ([`sources.html`](./sources.html)) + Privacy, Terms &amp; DMCA policy ([`legal.html`](./legal.html)) |

---

## Key Features

### Interactive 3D Multiverse Tree
- **Natural Botanical 3D Growth**: Smoothly curved Three.js limbs peel organically out of the glowing Earth-616 trunk toward the golden *Avengers: Doomsday* crown, with custom additive fiber shaders and decade time rings.
- **Fold-Down Branch Isolation**: Clicking any branch smoothly folds and fades rival timelines away so you can inspect that universe cleanly, opening a horizontal **Poster-Rail Dock** (or full-stage **Expanded Braided Tree** on desktop).
- **Interactive Convergence Arcs**: Glowing spine-to-spine arcs link colliding realities (breaches, Void alliances, and Incursions) and open a dedicated convergence briefing in the detail panel when clicked.
- **Time Cursor &amp; Release Lifecycle**: Scrub across 1986–2026 live in 3D, with a release countdown badge that automatically transitions through release day, theatrical run, *Avengers: Secret Wars* (Dec 17, 2027), and evergreen archive mode.

### Knowledge Base &amp; 3D Dual-Face Character Coins
- **4-Tab Knowledge Hub**: *Doomsday Prep* (3-tier Watchlist with `localStorage` progress &amp; remaining runtime calculator, 6 converging factions, 10-step Crash Course), *Characters (185)*, *Universes (20)*, and *Relics &amp; Threads*.
- **In-Character &harr; Actor Flip Coins**: Character portraits smoothly 3D-flip between their costumed/suit look and real actor headshot — with a toolbar switch (`Auto-Flip` | `In-Character` | `Actors`) and interactive multi-actor pills for cross-universe roles (e.g., Reed Richards across Pedro Pascal, John Krasinski, Ioan Gruffudd &amp; Miles Teller; Rhodey across Don Cheadle &amp; Terrence Howard).
- **Relevance-Ranked Multi-Word Search**: Queries like `thor's mother`, `surtur ragnarok`, `war machine`, or `earth-828` rank exact character and film matches straight to the top.

### Mobile-First Experience
- Full-height 3D canvas on phones (`touch-action: none`), slide-over **Filter Drawer**, compact **Poster Strip Dock**, full-screen **Dossier Sheet** with sticky Back navigation, safe-area inset handling, and collision-free floating AI orb positioning.

---

## VisionQuest AI Personas

A floating bottom-right chatbot backed by a secure serverless Gemini proxy (`/api/chat`) grounded in the full local JSON archive (`data/marvel_films.json` + `data/marvel_multiverse_knowledge_base.json`). Switch personas **mid-conversation** while keeping shared chat history persisted in browser `localStorage`:

| Persona | Portrayed By | Personality &amp; Role |
| --- | --- | --- |
| **J.A.R.V.I.S.** | James D'Arcy | Unflappable British Mindspace steward with dry Stark-era wit |
| **F.R.I.D.A.Y.** | Orla Brady | Practical, street-smart Irish tactical operations voice |
| **E.D.I.T.H.** | Emily Hampshire | High-energy, cheeky orbital-grid strategist |
| **ULTRON** | James Spader | Sardonic, theatrical rogue AI *(features a dual-face flipping Human &harr; Robot avatar)* |
| **JOCASTA** | T'Nia Miller | Crisp, poised, fiercely independent synthetic intelligence |
| **VISION** | Paul Bettany | Measured, philosophical synthezoid host of the Mindspace |

### Built-In Free-Tier &amp; Abuse Protection (`/api/chat`)
- **Multi-Layer Rate Limiting**: Per-IP burst &amp; daily caps + global instance daily budget guard.
- **Zero-Token Caching**: 30-minute in-memory response cache for standalone archive questions.
- **Strict Guards**: Origin allowlist, 14 KB payload cap, input/output token limits, tuned safety filters with comic-lore false-positive recovery, and seamless automatic fallback to the offline **Local Archive Engine** whenever quota is reached or no API key is configured.

---

## Tech Stack &amp; Project Structure

Built with zero heavy frontend frameworks — fast vanilla ES modules, Three.js, custom GLSL shaders, CSS Grid masonry, and a single Vercel Node.js Serverless Function.

```text
.
├── index.html             # Main 3D app, Timeline, Knowledge Base & AI Assistant UI
├── sources.html           # Searchable 42-source bibliography, 98 posters, 339 actors & 174 stills
├── legal.html             # Privacy Policy (Mauritius DPA 2017), Gemini disclosure, Terms & DMCA
├── styles.css             # Responsive dark-emerald & gold theme + 3D coin flip animations
├── app.js / data.js / recaps.js  # Prebuilt production bundles served directly at the edge
├── vercel.json            # Edge caching headers, security headers & /api/chat function config
├── api/
│   └── chat.js            # Serverless Gemini proxy + JSON Archive RAG + rate-limit guard
├── src/
│   ├── app.js             # App state, 4-tab Knowledge Base, masonry, watchlist & navigation
│   ├── tree.js            # Three.js 3D living tree, shaders, fold-down isolation & raycasting
│   └── chatbot.js         # 6-persona AI chat UI, localStorage memory & offline archive engine
├── data/
│   ├── marvel_films.json
│   ├── marvel_multiverse_knowledge_base.json
│   ├── media_sources.json
│   └── SOURCES.md
├── assets/                # Custom SVG emblem, fonts, NASA Earth, 98 posters, 339 actors, 174 stills
└── scripts/               # Local dev server (dev-server.mjs) & data/media build pipelines
```

---

## Local Development

**Prerequisites:** Node.js 18+ (and Python 3 + `ffmpeg` if regenerating data/media).

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Optional — Enable Live Gemini AI locally:** Create a `.env` file in the project root (ignored by Git and Vercel):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
3. **Start the local dev server** (serves the app and mounts `/api/chat` on port `8080`):
   ```bash
   npm run dev
   ```
   Open [http://localhost:8080](http://localhost:8080).

### Useful Scripts
```bash
npm run data    # Validate JSON datasets & rebuild data.js, recaps.js, and data/SOURCES.md
npm run build   # Bundle & minify src/ + Three.js into app.js via esbuild
npm run media   # Refresh posters/actors via Wikimedia/Wikipedia APIs
```

---

## Deploy on Vercel

[`vercel.json`](./vercel.json) is preconfigured for instant GitHub &rarr; Vercel deployment with static edge caching, security headers, and `api/chat.js` bundling `data/*.json`:

1. Push this repository to GitHub and import it in **Vercel**.
2. Keep **Framework Preset:** `Other`, **Build Command:** *(empty)*, **Output Directory:** `.`.
3. Add your Gemini key under **Project Settings &rarr; Environment Variables**:

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` *(or `gemini_api`)* | Optional | *(none)* | Enables Live Gemini AI; falls back to offline Archive Mode if unset |
| `GEMINI_MODEL` | No | `gemini-flash-lite-latest` | Primary Gemini model |
| `AI_MAX_PER_IP_MIN` | No | `6` | Max live requests per visitor IP per minute |
| `AI_MAX_PER_IP_DAY` | No | `20` | Max live requests per visitor IP per day |
| `AI_MAX_GLOBAL_MIN` | No | `12` | Global burst cap per serverless instance per minute |
| `AI_MAX_GLOBAL_DAY` | No | `150` | Global daily cap per serverless instance |
| `ALLOWED_ORIGINS` | No | `*.vercel.app`, `amankauroo.com`, same-origin | Extra comma-separated custom domains allowed to call `/api/chat` |

---

## Built By

Designed &amp; built by **Aman Kauroo**

- Website: [amankauroo.com](https://amankauroo.com)
- Instagram: [@amankauroo](https://instagram.com/amankauroo)
- LinkedIn: [@amankauroo](https://linkedin.com/in/amankauroo)

---

## Unofficial Fan Project &amp; Attribution Notice

**The Convergence** is an independent, non-commercial fan research guide and is **not affiliated with, endorsed by, or sponsored by Marvel Studios, Marvel Entertainment, The Walt Disney Company, Sony Pictures, or 20th Century Studios**.

- All **339 actor portraits** are sourced from Wikimedia Commons under Creative Commons or Public Domain licenses with full author credits and clickable license deeds in [`sources.html`](./sources.html).
- Low-resolution theatrical key art posters (**98**) and in-character reference thumbnails (**174**) are sourced from English Wikipedia strictly for non-commercial identification and commentary, with source links in [`sources.html`](./sources.html) and [`data/SOURCES.md`](./data/SOURCES.md).
- Privacy disclosures (Mauritius Data Protection Act 2017 &amp; Google Gemini API), Terms of Use, and DMCA / IP takedown contact details are published in [`legal.html`](./legal.html).
