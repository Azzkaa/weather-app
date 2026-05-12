# 🐱 CatWeather

> A cute pixel-art weather widget for your desktop — pinned to the corner of your screen, animated, and aware of your actual location.

<p align="center">
  <img src="docs/preview.gif" alt="CatWeather demo" width="320" />
</p>

CatWeather is a small Electron + React desktop app I built to learn how to ship a polished cross-machine widget. It auto-detects each user's location via IP, fetches real-time weather from a no-key public API, and renders a hand-drawn pixel-art kitty in front of an animated sky — Day Mode when the sun is up, Night Mode after dusk. Friction-free: no installer, no signup, just a 74 MB portable `.exe`.

---

## ✨ Features

- 🌍 **Auto-detected location** — IP geolocation via `ipwho.is`. Send the `.exe` to a friend in Karachi and it shows Karachi's weather. No permissions, no setup.
- ☀️ **Live weather** — Open-Meteo's free `/v1/forecast` endpoint, refreshing every 10 minutes. No API key required.
- 🌙 **Day / Night themes** — The sky PNG and the kitty's lighting react to the current `is_day` flag from the API, not your laptop clock.
- 🌧️ **Weather-aware effects** — Pixel raindrops fall on rainy days; storm conditions crank up the density.
- 🎵 **Sound effects** — Meow on the kitty, soft pop on hearts, blip on toggles. Overlapping clicks don't cut each other off.
- 🎨 **Pixel-art aesthetic** — Press Start 2P font, hand-drawn hearts and kitty, integer-scaled images, drop shadows.
- 🪟 **Frameless, transparent, always-on-top** Electron window — draggable by the title bar, lives in the corner of your screen.
- 🥒 **System tray icon** — right-click for show/hide/quit. The window persists between sessions.
- 💾 **Smart caching** — weather refreshes every 10 min, location every 12 h. Graceful offline fallback (Tabuk + cached weather).

## 🖼️ Screenshots

<p align="center">
  <img src="docs/day.png" alt="Day mode" width="280" />
  &nbsp;&nbsp;&nbsp;
  <img src="docs/night.png" alt="Night mode" width="280" />
</p>

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Desktop runtime | **Electron 32** (CommonJS main process, ESM renderer via Vite) |
| UI | **React 18** + **TypeScript 5.6** |
| Bundler | **Vite 5** (HMR in dev, static output in prod) |
| Packaging | **electron-builder 25** — produces portable `.exe` for Windows |
| Weather API | [Open-Meteo](https://open-meteo.com/) (free, no API key, WMO weather codes) |
| Geolocation API | [ipwho.is](https://ipwho.is/) (free, no API key, CORS-enabled) |
| Audio | Native `HTMLAudioElement` via a custom `useSound` hook |
| Styling | Plain CSS with CSS custom properties + keyframe animations |

## 🚀 Getting Started

### Prerequisites

- **Node.js 18+** and **npm 9+**
- **Windows 10/11** for the .exe build target (Linux/macOS need a different `electron-builder` config)

### Install

```bash
git clone https://github.com/<your-username>/weather-app.git
cd weather-app
npm install
```

### Run in development

```bash
npm run dev
```

Opens at `http://localhost:3000` — full hot-reload in the browser.

To run inside the actual Electron shell (transparent corner window, tray icon, etc.):

```bash
npm run build
npm run electron:start
```

### Build a distributable `.exe`

```bash
npm run electron:build
```

Output lands at `dist-app/CatWeather.exe` — a single portable 74 MB executable. No installer; recipients just double-click.

> **Note on signing:** the .exe isn't code-signed (signing certificates cost ~$200/year). Recipients will see Windows SmartScreen warn them — they need to click "More info → Run anyway". For wider distribution, sign with a real certificate.

## 🗂️ Project Structure

```
weather-app/
├── electron.cjs              # Electron main process (CommonJS)
├── preload.js                # contextBridge — exposes IPC to renderer safely
├── public/                   # Static assets, copied to dist/ at build
│   ├── kitty.png             # Main character sprite
│   ├── bubble.png            # Pastel heart (temp display + decoration)
│   ├── bubble2.png           # Heart variant for decorative hearts
│   ├── day.png, night.png    # Full pixel-art sky scenes
│   └── sounds/
│       ├── meow.wav
│       ├── bubble.wav
│       └── click.wav
└── src/
    ├── main.tsx
    ├── App.tsx               # Mounts WeatherCard
    ├── App.css               # All component styles + keyframe animations
    ├── index.css             # Reset + pixel font + global rules
    ├── electron.d.ts         # window.electronAPI types
    ├── types.ts
    ├── components/
    │   ├── WeatherCard.tsx   # Top-level composition
    │   ├── TitleBar.tsx      # Title + C°/F° toggle + close button
    │   ├── Character.tsx     # Kitty sprite + breath animation + meow click
    │   ├── TempBalloon.tsx   # Heart with temperature number overlay
    │   ├── SpeechBubble.tsx  # RPG-style status caption
    │   ├── SkyBackground.tsx # Day/Night PNG + horizontal pan + rain overlay
    │   ├── FloatingHearts.tsx# 4 decorative hearts at curated anchor positions
    │   └── RainOverlay.tsx   # Pixel raindrops, seeded random positions
    ├── hooks/
    │   ├── useWeather.ts     # Open-Meteo fetch, abort on unmount, 10-min refresh
    │   ├── useLocation.ts    # IP geolocation, 12-h localStorage cache, fallback
    │   └── useSound.ts       # Audio playback with cloneNode for overlapping plays
    └── utils/
        └── weatherCodes.ts   # WMO weather code → condition + caption
```

## 🧠 How it Works

### Weather

[`useWeather`](src/hooks/useWeather.ts) calls Open-Meteo's `/v1/forecast` with the user's coordinates, requesting `current=temperature_2m,weather_code,is_day`. The integer **WMO weather code** drives both the caption ("It's Sunny in X!") and the visual effects — raindrops render on codes 51–67, 80–82, and 95–99. An `AbortController` cancels in-flight requests on unmount or refetch.

### Location

[`useLocation`](src/hooks/useLocation.ts) does an initial render from `localStorage` (or a Tabuk fallback if first launch) so the UI paints instantly, then asynchronously asks `ipwho.is` for the user's `{ latitude, longitude, city }` based on their IP. The result is cached for 12 hours. Friends in different countries see their own local weather without any setup.

### Animations

All keyframes live in [`App.css`](src/App.css):

| Animation | Element | Detail |
|---|---|---|
| `charSway` | Kitty | Subtle translateY + ±1.5° rotation, 4.2s ease-in-out infinite |
| `bobHeart` | Temp hearts | Float up 8px + ±3° rotation, alternating delays so they don't sync |
| `floatHeart` | Decorative hearts | Per-instance rotation via `--rot` CSS custom property |
| `skyPan` | Sky background | Slow horizontal pan (90–110s) for parallax feel |
| `rainFall` | Raindrops | Linear translate from -20 to 540px, randomized speed |
| `pulse` | Speech bubble hearts | Tiny scale tick on a heartbeat |

### Sounds

[`useSound`](src/hooks/useSound.ts) — a 30-line hook with no external deps. It preloads an `HTMLAudioElement` on mount and clones it on each `play()` so multiple rapid clicks layer instead of cutting each other off. A failure listener logs missing files to the dev console.

### Security (Electron)

The main process uses `contextIsolation: true` and `nodeIntegration: false` — the renderer can only call the IPC methods explicitly exposed via [`preload.js`](preload.js) (`closeApp`, `minimizeApp`). No `nodeRequire` in the browser context.

## 🌐 APIs Used

Both are **free, no API key, CORS-enabled** — perfect for a redistributable widget:

- **[Open-Meteo](https://open-meteo.com/)** — weather data
- **[ipwho.is](https://ipwho.is/)** — IP geolocation

## 📦 Sharing the App

The `.exe` is portable but unsigned. To distribute:

1. Build: `npm run electron:build`
2. Upload `dist-app/CatWeather.exe` to Google Drive / OneDrive / Dropbox
3. Share the link

Email won't work — providers cap attachments at 20–25 MB and strip unsigned .exes. Cloud-share-link is the way.

## 🎨 Credits

- Pixel art (kitty, hearts, sky scenes): hand-drawn assets
- Font: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) by CodeMan38
- Built with [Claude Code](https://claude.com/claude-code)

## 📄 License

MIT — see [LICENSE](LICENSE) if added, otherwise free for personal use.
