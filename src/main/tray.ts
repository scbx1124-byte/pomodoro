import { Tray, Menu, nativeImage, BrowserWindow } from 'electron';
import path from 'node:path';
import { TimerPhase, TimerState } from './timer';

let tray: Tray | null = null;

function getIconPath(phase: TimerPhase): string {
  const name = phase === 'focus' ? 'tray-focus.png'
    : phase === 'shortBreak' || phase === 'longBreak' ? 'tray-break.png'
    : 'tray-idle.png';
  return path.join(__dirname, '..', '..', 'assets', name);
}

function formatTooltip(state: TimerState): string {
  if (state.phase === 'idle') return 'Pomodoro — Idle';
  const mins = Math.floor(state.remainingSeconds / 60);
  const secs = state.remainingSeconds % 60;
  const label = state.phase === 'focus' ? 'Focus' : state.phase === 'shortBreak' ? 'Short Break' : 'Long Break';
  return `Pomodoro — ${label} ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function createTray(
  mainWindow: BrowserWindow,
  getState: () => TimerState,
  actions: {
    onPauseResume: () => void;
    onSkip: () => void;
    onShow: () => void;
  },
): Tray {
  const icon = nativeImage.createFromPath(getIconPath('idle'));
  tray = new Tray(icon);
  tray.setToolTip('Pomodoro — Idle');

  tray.on('click', () => {
    if (mainWindow.isVisible()) {
      mainWindow.hide();
    } else {
      actions.onShow();
    }
  });

  return tray;
}

export function updateTray(state: TimerState): void {
  if (!tray) return;
  tray.setImage(nativeImage.createFromPath(getIconPath(state.phase)));
  tray.setToolTip(formatTooltip(state));
}

export function updateTrayMenu(isRunning: boolean, actions: {
  onPauseResume: () => void;
  onSkip: () => void;
  onQuit: () => void;
}): void {
  if (!tray) return;
  const contextMenu = Menu.buildFromTemplate([
    {
      label: isRunning ? 'Pause' : 'Resume',
      click: actions.onPauseResume,
    },
    {
      label: 'Skip',
      click: actions.onSkip,
    },
    { type: 'separator' },
    {
      label: 'Quit',
      click: actions.onQuit,
    },
  ]);
  tray.setContextMenu(contextMenu);
}
