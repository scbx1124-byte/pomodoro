# i18n Language Switching Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Chinese/English/Japanese language support with a quick cycle toggle button on the Timer page and a language option in Settings.

**Architecture:** Use react-i18next + i18next with static JSON translation bundles. Language preference stored in existing Settings (persisted to `data.json`). All components use `useTranslation()` for reactive re-rendering.

**Tech Stack:** react-i18next, i18next (zero runtime deps beyond these two)

---

### Task 1: Install dependencies and update data model

**Files:**
- Modify: `src/main/store.ts:26-33` and `src/main/store.ts:41-52`
- Modify: `src/main/ipc.ts:33-40`
- Modify: `src/renderer/types.d.ts:22-29`

- [ ] **Step 1: Install react-i18next and i18next**

Run: `npm install react-i18next i18next`
Expected: Packages added to package.json and node_modules

- [ ] **Step 2: Add language to Settings in store.ts**

In `src/main/store.ts`, add `language` to the `Settings` interface:

```typescript
export interface Settings {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number;
  notificationEnabled: boolean;
  tickSoundEnabled: boolean;
  language: 'en' | 'zh' | 'ja';
}
```

And add it to `DEFAULT_DATA`:

```typescript
const DEFAULT_DATA: AppData = {
  tasks: [],
  records: [],
  settings: {
    focusDuration: 25,
    shortBreakDuration: 5,
    longBreakDuration: 15,
    longBreakInterval: 4,
    notificationEnabled: true,
    tickSoundEnabled: false,
    language: 'en',
  },
};
```

- [ ] **Step 3: Add language to SettingsSchema in ipc.ts**

In `src/main/ipc.ts`, add language validation:

```typescript
const SettingsSchema = z.object({
  focusDuration: z.number().int().min(1).max(120).optional(),
  shortBreakDuration: z.number().int().min(1).max(60).optional(),
  longBreakDuration: z.number().int().min(1).max(60).optional(),
  longBreakInterval: z.number().int().min(1).max(10).optional(),
  notificationEnabled: z.boolean().optional(),
  tickSoundEnabled: z.boolean().optional(),
  language: z.enum(['en', 'zh', 'ja']).optional(),
});
```

- [ ] **Step 4: Add language to renderer Settings type**

In `src/renderer/types.d.ts`, add `language` to the `Settings` interface:

```typescript
interface Settings {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number;
  notificationEnabled: boolean;
  tickSoundEnabled: boolean;
  language: 'en' | 'zh' | 'ja';
}
```

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json src/main/store.ts src/main/ipc.ts src/renderer/types.d.ts
git commit -m "feat: add language field to Settings data model"
```

---

### Task 2: Create translation JSON files

**Files:**
- Create: `src/renderer/i18n/en.json`
- Create: `src/renderer/i18n/zh.json`
- Create: `src/renderer/i18n/ja.json`

- [ ] **Step 1: Create en.json**

```json
{
  "tabs": {
    "timer": "Timer",
    "tasks": "Tasks",
    "stats": "Stats",
    "settings": "Settings"
  },
  "timer": {
    "phase": {
      "focus": "Focus",
      "shortBreak": "Short Break",
      "longBreak": "Long Break",
      "ready": "Ready"
    },
    "startFocus": "Start Focus",
    "pause": "Pause",
    "resume": "Resume",
    "stop": "Stop"
  },
  "tasks": {
    "placeholder": "What are you working on?",
    "pomosLabel": "Pomos:",
    "add": "Add",
    "active": "Active",
    "done": "Done",
    "pomos": "pomos",
    "noActive": "No active tasks. Add one above."
  },
  "stats": {
    "week": "Week",
    "month": "Month",
    "all": "All",
    "sessions": "Sessions",
    "focusTime": "Focus Time",
    "completion": "Completion",
    "dailyBreakdown": "Daily Breakdown",
    "noSessions": "No focus sessions yet."
  },
  "settings": {
    "durations": "Durations (minutes)",
    "focus": "Focus",
    "shortBreak": "Short Break",
    "longBreak": "Long Break",
    "longBreakInterval": "Long Break Interval",
    "longBreakDesc": "Start a long break after every N focus sessions",
    "interval": "Interval",
    "notifications": "Notifications",
    "notificationDesc": "Timer completion alerts",
    "language": "Language",
    "loading": "Loading..."
  },
  "lang": {
    "en": "EN",
    "zh": "中文",
    "ja": "日本語"
  }
}
```

- [ ] **Step 2: Create zh.json**

```json
{
  "tabs": {
    "timer": "计时",
    "tasks": "任务",
    "stats": "统计",
    "settings": "设置"
  },
  "timer": {
    "phase": {
      "focus": "专注",
      "shortBreak": "短休息",
      "longBreak": "长休息",
      "ready": "准备"
    },
    "startFocus": "开始专注",
    "pause": "暂停",
    "resume": "继续",
    "stop": "停止"
  },
  "tasks": {
    "placeholder": "你在做什么？",
    "pomosLabel": "番茄数:",
    "add": "添加",
    "active": "进行中",
    "done": "已完成",
    "pomos": "番茄",
    "noActive": "暂无任务，添加一个吧。"
  },
  "stats": {
    "week": "周",
    "month": "月",
    "all": "全部",
    "sessions": "会话",
    "focusTime": "专注时间",
    "completion": "完成率",
    "dailyBreakdown": "每日统计",
    "noSessions": "暂无专注记录。"
  },
  "settings": {
    "durations": "时长设置（分钟）",
    "focus": "专注",
    "shortBreak": "短休息",
    "longBreak": "长休息",
    "longBreakInterval": "长休息间隔",
    "longBreakDesc": "每完成 N 次专注后进行长休息",
    "interval": "间隔",
    "notifications": "通知",
    "notificationDesc": "计时完成提醒",
    "language": "语言",
    "loading": "加载中..."
  },
  "lang": {
    "en": "EN",
    "zh": "中文",
    "ja": "日本語"
  }
}
```

- [ ] **Step 3: Create ja.json**

```json
{
  "tabs": {
    "timer": "タイマー",
    "tasks": "タスク",
    "stats": "統計",
    "settings": "設定"
  },
  "timer": {
    "phase": {
      "focus": "集中",
      "shortBreak": "短休憩",
      "longBreak": "長休憩",
      "ready": "準備"
    },
    "startFocus": "集中開始",
    "pause": "一時停止",
    "resume": "再開",
    "stop": "停止"
  },
  "tasks": {
    "placeholder": "何に取り組んでいますか？",
    "pomosLabel": "ポモ:",
    "add": "追加",
    "active": "進行中",
    "done": "完了",
    "pomos": "ポモ",
    "noActive": "アクティブなタスクはありません。"
  },
  "stats": {
    "week": "週",
    "month": "月",
    "all": "全期間",
    "sessions": "セッション",
    "focusTime": "集中時間",
    "completion": "完了率",
    "dailyBreakdown": "日別集計",
    "noSessions": "まだ集中セッションがありません。"
  },
  "settings": {
    "durations": "時間設定（分）",
    "focus": "集中",
    "shortBreak": "短休憩",
    "longBreak": "長休憩",
    "longBreakInterval": "長休憩の間隔",
    "longBreakDesc": "N回の集中後に長休憩を開始",
    "interval": "間隔",
    "notifications": "通知",
    "notificationDesc": "タイマー完了アラート",
    "language": "言語",
    "loading": "読み込み中..."
  },
  "lang": {
    "en": "EN",
    "zh": "中文",
    "ja": "日本語"
  }
}
```

- [ ] **Step 4: Commit**

```bash
git add src/renderer/i18n/
git commit -m "feat: add en/zh/ja translation JSON files"
```

---

### Task 3: Create i18n init module and LangToggle component

**Files:**
- Create: `src/renderer/i18n/index.ts`
- Create: `src/renderer/components/LangToggle/LangToggle.tsx`
- Create: `src/renderer/components/LangToggle/LangToggle.css`

- [ ] **Step 1: Create i18n init module**

```typescript
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';
import zh from './zh.json';
import ja from './ja.json';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    zh: { translation: zh },
    ja: { translation: ja },
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
```

- [ ] **Step 2: Create LangToggle.css**

```css
.lang-toggle {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-surface);
  color: var(--color-text-muted);
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}
.lang-toggle:hover {
  background: var(--color-accent);
  color: var(--color-text);
}
```

- [ ] **Step 3: Create LangToggle component**

```tsx
import { useTranslation } from 'react-i18next';
import './LangToggle.css';

const NEXT_LANG: Record<string, 'en' | 'zh' | 'ja'> = {
  en: 'zh',
  zh: 'ja',
  ja: 'en',
};

export default function LangToggle() {
  const { i18n, t } = useTranslation();

  const cycle = () => {
    const next = NEXT_LANG[i18n.language] || 'en';
    i18n.changeLanguage(next);
    window.api.updateSettings({ language: next });
  };

  return (
    <button className="lang-toggle" onClick={cycle} title={t('settings.language')}>
      {t(`lang.${i18n.language}`)}
    </button>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/renderer/i18n/index.ts src/renderer/components/LangToggle/
git commit -m "feat: add i18n init module and LangToggle component"
```

---

### Task 4: Update App.tsx with i18n

**Files:**
- Modify: `src/renderer/App.tsx`

- [ ] **Step 1: Rewrite App.tsx to use translations and initialize language from settings**

```tsx
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Timer from './components/Timer/Timer';
import TaskList from './components/TaskList/TaskList';
import Stats from './components/Stats/Stats';
import Settings from './components/Settings/Settings';
import './i18n';
import './styles/global.css';

type Tab = 'timer' | 'tasks' | 'stats' | 'settings';

export default function App() {
  const { t, i18n } = useTranslation();
  const [tab, setTab] = useState<Tab>('timer');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    window.api.getSettings().then(s => {
      i18n.changeLanguage(s.language);
      setReady(true);
    });
  }, [i18n]);

  if (!ready) return null;

  const tabs: { key: Tab; label: string }[] = [
    { key: 'timer', label: t('tabs.timer') },
    { key: 'tasks', label: t('tabs.tasks') },
    { key: 'stats', label: t('tabs.stats') },
    { key: 'settings', label: t('tabs.settings') },
  ];

  return (
    <>
      <nav style={{
        display: 'flex',
        gap: 4,
        background: 'var(--color-surface)',
        borderRadius: 'var(--radius)',
        padding: 4,
        width: '100%',
        maxWidth: 380,
      }}>
        {tabs.map(tabItem => (
          <button
            key={tabItem.key}
            onClick={() => setTab(tabItem.key)}
            style={{
              flex: 1,
              padding: '8px 12px',
              borderRadius: 10,
              background: tab === tabItem.key ? 'var(--color-primary)' : 'transparent',
              color: tab === tabItem.key ? '#fff' : 'var(--color-text-muted)',
              fontSize: 14,
              fontWeight: 500,
              transition: 'all 0.2s',
            }}
          >
            {tabItem.label}
          </button>
        ))}
      </nav>
      {tab === 'timer' && <Timer />}
      {tab === 'tasks' && <TaskList />}
      {tab === 'stats' && <Stats />}
      {tab === 'settings' && <Settings />}
    </>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/renderer/App.tsx
git commit -m "feat: wire up i18n in App with language init from settings"
```

---

### Task 5: Update Timer.tsx with translations and LangToggle

**Files:**
- Modify: `src/renderer/components/Timer/Timer.tsx`
- Modify: `src/renderer/components/Timer/Timer.css`

- [ ] **Step 1: Update Timer.tsx to use useTranslation and add LangToggle**

Replace the entire file:

```tsx
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import LangToggle from '../LangToggle/LangToggle';
import './Timer.css';

export default function Timer() {
  const { t } = useTranslation();
  const [timerState, setTimerState] = useState<TimerState>({
    phase: 'idle',
    remainingSeconds: 0,
    totalSeconds: 0,
    running: false,
    completedFocusCount: 0,
  });
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(() => {
    window.api.getTimerState().then(setTimerState);
    window.api.getSettings().then(setSettings);
    const unsub = window.api.onTimerTick((s) => setTimerState({ ...s }));
    return unsub;
  }, []);

  const mins = Math.floor(timerState.remainingSeconds / 60);
  const secs = timerState.remainingSeconds % 60;
  const progress = timerState.totalSeconds > 0
    ? (timerState.remainingSeconds / timerState.totalSeconds) * 100
    : 0;
  const circumference = 2 * Math.PI * 110;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const phaseLabel = timerState.phase === 'focus' ? t('timer.phase.focus')
    : timerState.phase === 'shortBreak' ? t('timer.phase.shortBreak')
    : timerState.phase === 'longBreak' ? t('timer.phase.longBreak')
    : t('timer.phase.ready');

  const accentColor = timerState.phase === 'focus' ? 'var(--color-focus)'
    : timerState.phase === 'shortBreak' ? 'var(--color-short-break)'
    : timerState.phase === 'longBreak' ? 'var(--color-long-break)'
    : 'var(--color-text-muted)';

  return (
    <div className="timer-container">
      <LangToggle />
      <div className="timer-ring">
        <svg width="260" height="260" viewBox="0 0 260 260">
          <circle
            cx="130" cy="130" r="110"
            fill="none"
            stroke="var(--color-surface)"
            strokeWidth="10"
          />
          <circle
            cx="130" cy="130" r="110"
            fill="none"
            stroke={accentColor}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 130 130)"
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        </svg>
        <div className="timer-center">
          <div className="timer-phase">{phaseLabel}</div>
          <div className="timer-time">
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </div>
          <div className="timer-session">
            #{timerState.completedFocusCount + 1}
          </div>
        </div>
      </div>

      <div className="timer-controls">
        {timerState.phase === 'idle' && (
          <button className="btn-start" onClick={() => window.api.startFocus()}>
            {t('timer.startFocus')}
          </button>
        )}
        {timerState.phase !== 'idle' && (
          <>
            {timerState.running ? (
              <button className="btn-pause" onClick={() => window.api.pauseTimer()}>
                {t('timer.pause')}
              </button>
            ) : (
              <button className="btn-resume" onClick={() => window.api.resumeTimer()}>
                {t('timer.resume')}
              </button>
            )}
            <button className="btn-stop" onClick={() => window.api.stopTimer()}>
              {t('timer.stop')}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Update Timer.css to support position:relative on container**

Read `Timer.css` and add `position: relative;` to `.timer-container` if not already present. The LangToggle uses absolute positioning relative to the timer container.

Run to check: `grep "position" src/renderer/components/Timer/Timer.css`

If `.timer-container` has no `position`, add it:

```css
.timer-container {
  position: relative;
  /* ...existing styles unchanged */
}
```

- [ ] **Step 3: Commit**

```bash
git add src/renderer/components/Timer/
git commit -m "feat: translate Timer and add LangToggle"
```

---

### Task 6: Update TaskList.tsx with translations

**Files:**
- Modify: `src/renderer/components/TaskList/TaskList.tsx`

- [ ] **Step 1: Rewrite TaskList.tsx with useTranslation**

```tsx
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTasks } from '../../hooks/useTasks';
import './TaskList.css';

export default function TaskList() {
  const { t } = useTranslation();
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const [title, setTitle] = useState('');
  const [est, setEst] = useState(1);

  const handleAdd = async () => {
    if (!title.trim()) return;
    await addTask(title.trim(), est);
    setTitle('');
    setEst(1);
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="tasklist-container">
      <div className="tasklist-input-row">
        <input
          className="tasklist-input"
          placeholder={t('tasks.placeholder')}
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
        />
        <div className="tasklist-est-row">
          <span className="tasklist-est-label">{t('tasks.pomosLabel')}</span>
          <button onClick={() => setEst(Math.max(1, est - 1))}>-</button>
          <span className="tasklist-est-value">{est}</span>
          <button onClick={() => setEst(Math.min(20, est + 1))}>+</button>
        </div>
        <button className="tasklist-add-btn" onClick={handleAdd}>{t('tasks.add')}</button>
      </div>

      <div className="tasklist-section">
        <h3 className="tasklist-heading">{t('tasks.active')} ({activeTasks.length})</h3>
        {activeTasks.map(task => (
          <div key={task.id} className="task-item">
            <button className="task-checkbox" onClick={() => toggleTask(task.id)} />
            <div className="task-info">
              <span className="task-title">{task.title}</span>
              <span className="task-pomos">
                {task.completedPomodoros}/{task.estimatedPomodoros} {t('tasks.pomos')}
              </span>
            </div>
            <button className="task-delete" onClick={() => deleteTask(task.id)}>x</button>
          </div>
        ))}
        {activeTasks.length === 0 && (
          <p className="tasklist-empty">{t('tasks.noActive')}</p>
        )}
      </div>

      {completedTasks.length > 0 && (
        <div className="tasklist-section">
          <h3 className="tasklist-heading">{t('tasks.done')} ({completedTasks.length})</h3>
          {completedTasks.map(task => (
            <div key={task.id} className="task-item task-done">
              <button className="task-checkbox checked" onClick={() => toggleTask(task.id)}>✓</button>
              <div className="task-info">
                <span className="task-title done">{task.title}</span>
                <span className="task-pomos">
                  {task.completedPomodoros}/{task.estimatedPomodoros} {t('tasks.pomos')}
                </span>
              </div>
              <button className="task-delete" onClick={() => deleteTask(task.id)}>x</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/renderer/components/TaskList/TaskList.tsx
git commit -m "feat: translate TaskList to en/zh/ja"
```

---

### Task 7: Update Stats.tsx with translations

**Files:**
- Modify: `src/renderer/components/Stats/Stats.tsx`

- [ ] **Step 1: Rewrite Stats.tsx with useTranslation**

```tsx
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Stats.css';

export default function Stats() {
  const { t } = useTranslation();
  const [range, setRange] = useState<'week' | 'month' | 'all'>('week');
  const [records, setRecords] = useState<TimerRecord[]>([]);

  useEffect(() => {
    window.api.getRecords(range).then(setRecords);
  }, [range]);

  const focusRecords = records.filter(r => r.type === 'focus');
  const totalFocus = focusRecords.length;
  const totalFocusMinutes = focusRecords.reduce((sum, r) => sum + r.duration, 0);
  const completedFocus = focusRecords.filter(r => !r.interrupted).length;
  const completionRate = totalFocus > 0 ? Math.round((completedFocus / totalFocus) * 100) : 0;

  const dailyMap = new Map<string, number>();
  focusRecords.forEach(r => {
    const day = r.completedAt.slice(0, 10);
    dailyMap.set(day, (dailyMap.get(day) || 0) + 1);
  });
  const dailyEntries = [...dailyMap.entries()].sort().reverse();
  const maxCount = Math.max(...dailyEntries.map(([, c]) => c), 1);

  const hours = Math.floor(totalFocusMinutes / 60);
  const mins = totalFocusMinutes % 60;

  const rangeLabels: Record<string, string> = {
    week: t('stats.week'),
    month: t('stats.month'),
    all: t('stats.all'),
  };

  return (
    <div className="stats-container">
      <div className="stats-range-row">
        {(['week', 'month', 'all'] as const).map(r => (
          <button
            key={r}
            className={`stats-range-btn ${range === r ? 'active' : ''}`}
            onClick={() => setRange(r)}
          >
            {rangeLabels[r]}
          </button>
        ))}
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <span className="stat-value">{totalFocus}</span>
          <span className="stat-label">{t('stats.sessions')}</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{hours}h {mins}m</span>
          <span className="stat-label">{t('stats.focusTime')}</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{completionRate}%</span>
          <span className="stat-label">{t('stats.completion')}</span>
        </div>
      </div>

      <div className="stats-daily">
        <h3 className="stats-heading">{t('stats.dailyBreakdown')}</h3>
        {dailyEntries.map(([day, count]) => (
          <div key={day} className="stats-daily-row">
            <span className="stats-day">{day}</span>
            <div className="stats-bar-track">
              <div
                className="stats-bar-fill"
                style={{ width: `${(count / maxCount) * 100}%` }}
              />
            </div>
            <span className="stats-count">{count}</span>
          </div>
        ))}
        {dailyEntries.length === 0 && (
          <p className="stats-empty">{t('stats.noSessions')}</p>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/renderer/components/Stats/Stats.tsx
git commit -m "feat: translate Stats to en/zh/ja"
```

---

### Task 8: Update Settings.tsx with translations and language row

**Files:**
- Modify: `src/renderer/components/Settings/Settings.tsx`

- [ ] **Step 1: Rewrite Settings.tsx with useTranslation and language selector**

```tsx
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Settings.css';

export default function SettingsComponent() {
  const { t, i18n } = useTranslation();
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(() => {
    window.api.getSettings().then(setSettings);
  }, []);

  if (!settings) return <div className="settings-loading">{t('settings.loading')}</div>;

  const update = async (partial: Partial<Settings>) => {
    const updated = await window.api.updateSettings(partial);
    setSettings(updated);
  };

  const cycleLanguage = () => {
    const next: Record<string, 'en' | 'zh' | 'ja'> = { en: 'zh', zh: 'ja', ja: 'en' };
    const lang = next[settings.language] || 'en';
    i18n.changeLanguage(lang);
    update({ language: lang });
  };

  return (
    <div className="settings-container">
      <div className="settings-group">
        <h3 className="settings-heading">{t('settings.durations')}</h3>
        <SettingRow label={t('settings.focus')} value={settings.focusDuration} min={1} max={120} onChange={v => update({ focusDuration: v })} />
        <SettingRow label={t('settings.shortBreak')} value={settings.shortBreakDuration} min={1} max={60} onChange={v => update({ shortBreakDuration: v })} />
        <SettingRow label={t('settings.longBreak')} value={settings.longBreakDuration} min={1} max={60} onChange={v => update({ longBreakDuration: v })} />
      </div>

      <div className="settings-group">
        <h3 className="settings-heading">{t('settings.longBreakInterval')}</h3>
        <p className="settings-desc">{t('settings.longBreakDesc')}</p>
        <SettingRow label={t('settings.interval')} value={settings.longBreakInterval} min={1} max={10} onChange={v => update({ longBreakInterval: v })} />
      </div>

      <div className="settings-group">
        <h3 className="settings-heading">{t('settings.notifications')}</h3>
        <label className="settings-toggle">
          <span>{t('settings.notificationDesc')}</span>
          <input
            type="checkbox"
            checked={settings.notificationEnabled}
            onChange={e => update({ notificationEnabled: e.target.checked })}
          />
        </label>
      </div>

      <div className="settings-group">
        <h3 className="settings-heading">{t('settings.language')}</h3>
        <div className="setting-row">
          <span className="setting-label">{t(`lang.${settings.language}`)}</span>
          <button className="lang-cycle-btn" onClick={cycleLanguage}>
            {t(`lang.${settings.language}`)} →
          </button>
        </div>
      </div>
    </div>
  );
}

function SettingRow({ label, value, min, max, onChange }: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="setting-row">
      <span className="setting-label">{label}</span>
      <div className="setting-control">
        <button onClick={() => onChange(Math.max(min, value - 1))}>-</button>
        <span className="setting-value">{value}</span>
        <button onClick={() => onChange(Math.min(max, value + 1))}>+</button>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/renderer/components/Settings/Settings.tsx
git commit -m "feat: translate Settings and add language selector"
```

---

### Task 9: Final testing and verification

- [ ] **Step 1: Run TypeScript compilation check**

Run: `npx tsc --noEmit`
Expected: Zero errors

- [ ] **Step 2: Run existing unit tests**

Run: `npm test`
Expected: All 21 tests pass (store + timer)

- [ ] **Step 3: Start the app and verify**

Run: `npm start`
Expected: App opens with English by default
- Click 中 on Timer page → UI switches to Chinese
- Click 日本語 → UI switches to Japanese
- Go to Settings → Language row shows current language
- Click cycle button in Settings → language changes on Timer page too
- Restart app → language persists

- [ ] **Step 4: Rebuild and verify packaged exe**

Run: `npx electron-forge package`
Expected: Package succeeds
- Run `out/Pomodoro-win32-x64/Pomodoro.exe`
- Verify language switching works in packaged app

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "chore: final verification of i18n feature"
```
