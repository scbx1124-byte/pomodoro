import { ipcMain } from 'electron';
import { z } from 'zod';
import { readData, writeData, Task } from './store';
import { TimerState } from './timer';
import { updateTray, updateTrayMenu } from './tray';

interface TimerActions {
  getState: () => TimerState;
  onStartFocus: () => void;
  onPauseResume: () => void;
  onSkip: () => void;
  getActiveTaskId: () => string | null;
  setActiveTaskId: (id: string | null) => void;
  getTrayActions: () => {
    onPauseResume: () => void;
    onSkip: () => void;
    onShow: () => void;
    onQuit: () => void;
  };
}

let actions: TimerActions;

export function setTimerActions(a: TimerActions): void {
  actions = a;
}

const TaskSchema = z.object({
  title: z.string().min(1),
  estimatedPomodoros: z.number().int().min(1).max(20),
});

const SettingsSchema = z.object({
  focusDuration: z.number().int().min(1).max(120).optional(),
  shortBreakDuration: z.number().int().min(1).max(60).optional(),
  longBreakDuration: z.number().int().min(1).max(60).optional(),
  longBreakInterval: z.number().int().min(1).max(10).optional(),
  notificationEnabled: z.boolean().optional(),
  tickSoundEnabled: z.boolean().optional(),
  language: z.enum(['en', 'zh', 'ja']).optional(),
});

export function registerIpcHandlers(): void {
  // Timer controls
  ipcMain.handle('start-focus', () => {
    actions.onStartFocus();
    return actions.getState();
  });

  ipcMain.handle('pause-timer', () => {
    actions.onPauseResume();
    return actions.getState();
  });

  ipcMain.handle('resume-timer', () => {
    actions.onPauseResume();
    return actions.getState();
  });

  ipcMain.handle('stop-timer', () => {
    actions.onSkip();
    return actions.getState();
  });

  ipcMain.handle('get-timer-state', () => {
    return actions.getState();
  });

  ipcMain.handle('set-active-task', (_event, taskId: string | null) => {
    actions.setActiveTaskId(taskId);
  });

  // Tasks
  ipcMain.handle('get-tasks', () => readData().tasks);

  ipcMain.handle('add-task', (_event, input: unknown) => {
    const parsed = TaskSchema.parse(input);
    const data = readData();
    const task: Task = {
      id: crypto.randomUUID(),
      title: parsed.title,
      estimatedPomodoros: parsed.estimatedPomodoros,
      completedPomodoros: 0,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    data.tasks.push(task);
    writeData(data);
    return task;
  });

  ipcMain.handle('toggle-task', (_event, id: string) => {
    const data = readData();
    const task = data.tasks.find(t => t.id === id);
    if (!task) throw new Error(`Task ${id} not found`);
    task.completed = !task.completed;
    writeData(data);
    return task;
  });

  ipcMain.handle('delete-task', (_event, id: string) => {
    const data = readData();
    data.tasks = data.tasks.filter(t => t.id !== id);
    writeData(data);
  });

  // Records
  ipcMain.handle('get-records', (_event, range: 'week' | 'month' | 'all') => {
    const data = readData();
    if (range === 'all') return data.records;
    const now = new Date();
    const cutoff = new Date();
    if (range === 'week') cutoff.setDate(now.getDate() - 7);
    else cutoff.setMonth(now.getMonth() - 1);
    return data.records.filter(r => new Date(r.completedAt) >= cutoff);
  });

  // Settings
  ipcMain.handle('get-settings', () => readData().settings);

  ipcMain.handle('update-settings', (_event, input: unknown) => {
    const parsed = SettingsSchema.parse(input);
    const data = readData();
    data.settings = { ...data.settings, ...parsed };
    writeData(data);
    return data.settings;
  });
}
