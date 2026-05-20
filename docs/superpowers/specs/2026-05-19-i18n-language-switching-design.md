# i18n Language Switching Design

**Goal:** Add Chinese/English/Japanese language support with a quick cycle toggle on the Timer page and a language option in Settings.

**Architecture:** Use react-i18next with JSON translation files per language. Language preference is stored in the existing Settings data model (persisted to `data.json`). The `i18next` instance is initialized at app startup with the stored language, and all components use the `useTranslation()` hook for reactive re-rendering.

**Tech Stack:** react-i18next, i18next (no backend plugin needed — translations are bundled as static JSON)

---

## Data Model

Extend `Settings` in `src/renderer/types.d.ts`:

```typescript
interface Settings {
  // ...existing fields
  language: 'en' | 'zh' | 'ja';
}
```

Default: `'en'`. Old data files missing this key fall back to the default via `readData()`.

---

## File Structure

- Create: `src/renderer/i18n/index.ts` — i18next init, exports the configured instance
- Create: `src/renderer/i18n/en.json` — English translations (~60 keys)
- Create: `src/renderer/i18n/zh.json` — Chinese translations
- Create: `src/renderer/i18n/ja.json` — Japanese translations
- Create: `src/renderer/components/LangToggle/LangToggle.tsx` — Cycle button component
- Modify: `src/renderer/App.tsx` — useTranslation for tab labels, import i18n init
- Modify: `src/renderer/components/Timer/Timer.tsx` — useTranslation, add LangToggle
- Modify: `src/renderer/components/TaskList/TaskList.tsx` — useTranslation
- Modify: `src/renderer/components/Stats/Stats.tsx` — useTranslation
- Modify: `src/renderer/components/Settings/Settings.tsx` — useTranslation, add language row
- Modify: `src/renderer/types.d.ts` — Add `language` to Settings
- Modify: `src/main/store.ts` — Add `language: 'en'` to default settings

---

## Translation Keys (all components)

### App (tabs)
```
tabs.timer, tabs.tasks, tabs.stats, tabs.settings
```

### Timer
```
timer.phase.focus, timer.phase.shortBreak, timer.phase.longBreak, timer.phase.ready
timer.startFocus, timer.pause, timer.resume, timer.stop
```

### TaskList
```
tasks.placeholder, tasks.pomosLabel, tasks.add
tasks.active (N), tasks.done (N), tasks.pomos (N/N pomos)
tasks.noActive, tasks.noCompleted
```

### Stats
```
stats.week, stats.month, stats.all
stats.sessions, stats.focusTime, stats.completion
stats.dailyBreakdown, stats.noSessions
```

### Settings
```
settings.durations, settings.focus, settings.shortBreak, settings.longBreak
settings.longBreakInterval, settings.longBreakDesc, settings.interval
settings.notifications, settings.notificationDesc
settings.language, settings.loading
```

### LangToggle
```
lang.label (中 / EN / 日 — derived from current language, showing next)
```

---

## LangToggle Component

A small button (32x32 or similar) positioned top-right on the Timer page. Shows the current language code. Clicking it cycles to the next language:

```
en → zh → ja → en (循环)
```

It calls `window.api.updateSettings({ language: newLang })` and also calls `i18next.changeLanguage(newLang)` for immediate UI update.

The Settings page adds a similar row (label + cycle button) under the Notifications group.

---

## Error Handling

- Translations are bundled at build time — no runtime fetch, no network errors
- Missing keys fall back to the English value (i18next default behavior)
- If `settings.language` is somehow invalid, `readData()` falls back to `'en'`

## Testing

- Verify all three languages render correctly in `npm start`
- Verify language persists across app restarts
- Verify the cycle button cycles through all three languages
- Verify Settings language row syncs with the Timer page toggle
