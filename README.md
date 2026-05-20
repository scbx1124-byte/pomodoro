# Pomodoro

A beautiful, focused Pomodoro timer desktop app. Stay productive with timed focus sessions, task tracking, and detailed stats — all wrapped in a playful Duolingo-inspired design.

---

## Features

### Intuitive Timer

A large SVG countdown ring sits at the center of the app. Colors shift by phase — green for focus, orange for short breaks, blue for long breaks. The ring animates smoothly as time ticks down, giving you a clear sense of progress at a glance.

- One-click start for focus sessions
- Pause, resume, or stop at any time
- Auto-transitions between focus → break → focus cycles
- Configurable duration for focus, short break, and long break
- Session counter so you always know which pomodoro you're on

### Task List with Pomodoro Estimates

Plan your work before you start. Each task gets an estimated number of pomodoros — the timer counts down against your estimate, giving you a clear target.

- Add tasks with a title and pomodoro estimate
- Check off completed tasks
- Pomodoro counter tracks how many sessions each task consumed
- Delete tasks you no longer need
- Active/sectioned layout keeps pending and done tasks separated

### Statistics That Matter

Understand how you spend your time. Stats are grouped by day, week, or month with clean bar charts showing completed sessions.

- Total focus sessions completed
- Total focus time in minutes
- Daily breakdown with proportional bars
- Quick range toggle between day / week / month views

### System Tray Integration

The app lives in your system tray, not your taskbar. The tray icon changes to reflect your current phase — idle, focusing, or on break. Right-click for quick actions: pause, skip, or quit.

### Desktop Notifications

Native OS notifications fire when a session ends, so you know it's time to take a break or get back to work even when the app is minimized.

### Multi-Language Support

Switch between English, Chinese (中文), and Japanese (日本語) with one click. A globe-icon toggle sits right on the timer page for quick cycling. Language preference persists across restarts.

### Duolingo-Inspired Design

A light, cheerful interface with rounded cards, soft shadows, and bold 3D buttons. The green `#58CC02` primary color keeps things energetic without being harsh. Every button press has a satisfying "push-down" effect.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Desktop shell | Electron 34 |
| UI | React 19 + TypeScript 5 |
| Build | Vite 6 (via Electron Forge) |
| State | React hooks + IPC to main process |
| i18n | react-i18next / i18next |
| Validation | Zod (all IPC inputs) |
| Testing | Vitest + Testing Library |
| Packaging | electron-forge (Squirrel + Zip + deb + rpm) |

---

## Download

Grab the latest installer from the [Releases](https://github.com/scbx1124-byte/pomodoro/releases) page.

- **Windows:** `Pomodoro-win32-x64-1.0.0.zip` — unzip and run `Pomodoro.exe`

---

## Development

### Prerequisites

- Node.js 18+
- npm

### Setup

```bash
git clone https://github.com/scbx1124-byte/pomodoro.git
cd pomodoro
npm install
```

### Run in dev mode

```bash
npm start
```

### Run tests

```bash
npm test
```

### Package for distribution

```bash
npm run make
```

Outputs go to `out/make/`.

---

## Project Structure

```
src/
├── main/           # Electron main process
│   ├── index.ts    # App entry, window creation
│   ├── ipc.ts      # IPC handlers (Zod-validated)
│   ├── store.ts    # JSON persistence layer
│   ├── timer.ts    # Timer state machine
│   ├── tray.ts     # System tray integration
│   ├── notifier.ts # Desktop notifications
│   └── __tests__/  # Main process tests
├── preload/
│   └── preload.ts  # contextBridge API
└── renderer/       # React frontend
    ├── App.tsx     # Root component with tab nav
    ├── components/
    │   ├── Timer/      # SVG ring timer + controls
    │   ├── TaskList/   # Task management
    │   ├── Stats/      # Session statistics
    │   ├── Settings/   # Preferences panel
    │   └── LangToggle/ # Language cycle button
    ├── hooks/      # useTimer, useTasks
    ├── i18n/       # Translation files (en/zh/ja)
    └── styles/     # Global CSS variables
```

## License

MIT
