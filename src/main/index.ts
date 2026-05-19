import { app, BrowserWindow, powerMonitor } from 'electron';
import path from 'node:path';
import {
  createInitialState,
  startFocus,
  startBreak,
  tick,
  pause,
  resume,
  stop,
  complete,
  handleSleepResume,
  TimerState,
} from './timer';
import { createTray, updateTray, updateTrayMenu } from './tray';
import { sendTimerCompleteNotification } from './notifier';
import { readData, writeData, TimerRecord } from './store';
import { registerIpcHandlers, setTimerActions } from './ipc';

declare const MAIN_WINDOW_VITE_DEV_SERVER_URL: string;
declare const MAIN_WINDOW_VITE_NAME: string;

let mainWindow: BrowserWindow | null = null;
let timerState: TimerState = createInitialState();
let tickInterval: ReturnType<typeof setInterval> | null = null;
let lastTickTimestamp: number = Date.now();
let activeTaskId: string | null = null;

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 420,
    height: 700,
    minWidth: 360,
    minHeight: 600,
    show: true,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`));
  }

  mainWindow.on('close', (event) => {
    if (timerState.running) {
      event.preventDefault();
      mainWindow?.hide();
    }
  });
}

function broadcastState(): void {
  mainWindow?.webContents.send('timer-tick', timerState);
}

function saveRecord(interrupted: boolean): void {
  const data = readData();
  const actualDuration = Math.round((timerState.totalSeconds - timerState.remainingSeconds) / 60);
  const record: TimerRecord = {
    id: crypto.randomUUID(),
    taskId: activeTaskId,
    type: timerState.phase === 'focus' ? 'focus'
      : timerState.phase === 'shortBreak' ? 'shortBreak'
      : 'longBreak',
    duration: actualDuration,
    startedAt: new Date(Date.now() - actualDuration * 60 * 1000).toISOString(),
    completedAt: new Date().toISOString(),
    interrupted,
  };
  data.records.push(record);
  if (!interrupted && record.taskId && record.type === 'focus') {
    const task = data.tasks.find(t => t.id === record.taskId);
    if (task) task.completedPomodoros += 1;
  }
  writeData(data);
}

function startTickInterval(): void {
  clearTickInterval();
  lastTickTimestamp = Date.now();
  tickInterval = setInterval(() => {
    timerState = tick(timerState);
    lastTickTimestamp = Date.now();

    if (timerState.remainingSeconds <= 0 && timerState.running) {
      onTimerComplete();
    }

    broadcastState();
    updateTray(timerState);
  }, 1000);
}

function clearTickInterval(): void {
  if (tickInterval) {
    clearInterval(tickInterval);
    tickInterval = null;
  }
}

function onTimerComplete(): void {
  saveRecord(false);
  const settings = readData().settings;
  const result = complete(timerState, settings.longBreakInterval);
  timerState = result.state;
  clearTickInterval();

  sendTimerCompleteNotification('focus');

  if (result.shouldStartBreak) {
    timerState = startBreak(
      timerState,
      settings.shortBreakDuration,
      settings.longBreakDuration,
      settings.longBreakInterval,
    );
    startTickInterval();
  }

  broadcastState();
  updateTray(timerState);
}

function onSkip(): void {
  if (timerState.running && timerState.phase === 'focus') {
    saveRecord(true);
  }
  clearTickInterval();
  timerState = stop(timerState);
  broadcastState();
  updateTray(timerState);
}

function onPauseResume(): void {
  if (timerState.running) {
    timerState = pause(timerState);
    clearTickInterval();
  } else if (timerState.phase !== 'idle') {
    timerState = resume(timerState);
    startTickInterval();
  }
  broadcastState();
  updateTray(timerState);
}

function onStartFocus(): void {
  const settings = readData().settings;
  timerState = startFocus(timerState, settings.focusDuration);
  startTickInterval();
  broadcastState();
  updateTray(timerState);
}

// --- App lifecycle ---

app.whenReady().then(() => {
  const trayActions = {
    onPauseResume,
    onSkip,
    onShow: () => { mainWindow?.show(); mainWindow?.focus(); },
    onQuit: () => {
      if (timerState.running) {
        saveRecord(true);
      }
      app.quit();
    },
  };

  setTimerActions({
    getState: () => timerState,
    onStartFocus,
    onPauseResume,
    onSkip,
    getActiveTaskId: () => activeTaskId,
    setActiveTaskId: (id: string | null) => { activeTaskId = id; },
    getTrayActions: () => trayActions,
  });

  registerIpcHandlers();
  createWindow();

  createTray(mainWindow!, () => timerState, trayActions);
  updateTrayMenu(false, trayActions);

  powerMonitor.on('resume', () => {
    timerState = handleSleepResume(timerState, lastTickTimestamp, Date.now());
    broadcastState();
    updateTray(timerState);
  });

  app.on('before-quit', () => {
    clearTickInterval();
  });
});

app.on('window-all-closed', () => { /* stay in tray */ });

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
