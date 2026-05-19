interface Task {
  id: string;
  title: string;
  estimatedPomodoros: number;
  completedPomodoros: number;
  completed: boolean;
  createdAt: string;
}

type RecordType = 'focus' | 'shortBreak' | 'longBreak';

interface TimerRecord {
  id: string;
  taskId: string | null;
  type: RecordType;
  duration: number;
  startedAt: string;
  completedAt: string;
  interrupted: boolean;
}

interface Settings {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number;
  notificationEnabled: boolean;
  tickSoundEnabled: boolean;
  language: 'en' | 'zh' | 'ja';
}

type TimerPhase = 'idle' | 'focus' | 'shortBreak' | 'longBreak';

interface TimerState {
  phase: TimerPhase;
  remainingSeconds: number;
  totalSeconds: number;
  running: boolean;
  completedFocusCount: number;
}

interface PomodoroAPI {
  startFocus: () => Promise<TimerState>;
  pauseTimer: () => Promise<TimerState>;
  resumeTimer: () => Promise<TimerState>;
  stopTimer: () => Promise<TimerState>;
  getTimerState: () => Promise<TimerState>;
  setActiveTask: (taskId: string | null) => Promise<void>;
  onTimerTick: (callback: (state: TimerState) => void) => () => void;
  getTasks: () => Promise<Task[]>;
  addTask: (title: string, estimatedPomodoros: number) => Promise<Task>;
  toggleTask: (id: string) => Promise<Task>;
  deleteTask: (id: string) => Promise<void>;
  getRecords: (range: 'week' | 'month' | 'all') => Promise<TimerRecord[]>;
  getSettings: () => Promise<Settings>;
  updateSettings: (partial: Partial<Settings>) => Promise<Settings>;
}

interface Window {
  api: PomodoroAPI;
}
