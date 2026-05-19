import fs from 'node:fs';
import path from 'node:path';
import { app } from 'electron';

export interface Task {
  id: string;
  title: string;
  estimatedPomodoros: number;
  completedPomodoros: number;
  completed: boolean;
  createdAt: string;
}

export type RecordType = 'focus' | 'shortBreak' | 'longBreak';

export interface TimerRecord {
  id: string;
  taskId: string | null;
  type: RecordType;
  duration: number;
  startedAt: string;
  completedAt: string;
  interrupted: boolean;
}

export interface Settings {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number;
  notificationEnabled: boolean;
  tickSoundEnabled: boolean;
  language: 'en' | 'zh' | 'ja';
}

export interface AppData {
  tasks: Task[];
  records: TimerRecord[];
  settings: Settings;
}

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

function getDataPath(): string {
  const userDataPath = app.getPath('userData');
  return path.join(userDataPath, 'data.json');
}

export function readData(): AppData {
  const filePath = getDataPath();
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as AppData;
  } catch (err: unknown) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') {
      const defaults = structuredClone(DEFAULT_DATA);
      writeData(defaults);
      return defaults;
    }
    // Corrupted file — backup and reset
    try {
      fs.copyFileSync(filePath, filePath + '.bak');
    } catch { /* ignore backup failure */ }
    const defaults = structuredClone(DEFAULT_DATA);
    writeData(defaults);
    return defaults;
  }
}

export function writeData(data: AppData): void {
  const filePath = getDataPath();
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tmpPath = filePath + '.tmp';
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, filePath);
}
