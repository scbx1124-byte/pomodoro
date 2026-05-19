export type TimerPhase = 'idle' | 'focus' | 'shortBreak' | 'longBreak';

export interface TimerState {
  phase: TimerPhase;
  remainingSeconds: number;
  totalSeconds: number;
  running: boolean;
  completedFocusCount: number;
}

export function createInitialState(): TimerState {
  return {
    phase: 'idle',
    remainingSeconds: 0,
    totalSeconds: 0,
    running: false,
    completedFocusCount: 0,
  };
}

export function startFocus(state: TimerState, focusDurationMinutes: number): TimerState {
  return {
    ...state,
    phase: 'focus',
    remainingSeconds: focusDurationMinutes * 60,
    totalSeconds: focusDurationMinutes * 60,
    running: true,
  };
}

export function startBreak(
  state: TimerState,
  shortBreakMinutes: number,
  longBreakMinutes: number,
  longBreakInterval: number,
): TimerState {
  const isLongBreak = state.completedFocusCount > 0 && state.completedFocusCount % longBreakInterval === 0;
  const phase = isLongBreak ? 'longBreak' : 'shortBreak';
  const durationMinutes = isLongBreak ? longBreakMinutes : shortBreakMinutes;
  return {
    ...state,
    phase,
    remainingSeconds: durationMinutes * 60,
    totalSeconds: durationMinutes * 60,
    running: true,
  };
}

export function tick(state: TimerState): TimerState {
  if (!state.running || state.remainingSeconds <= 0) {
    return state;
  }
  return { ...state, remainingSeconds: state.remainingSeconds - 1 };
}

export function pause(state: TimerState): TimerState {
  return { ...state, running: false };
}

export function resume(state: TimerState): TimerState {
  if (state.phase === 'idle') return state;
  return { ...state, running: true };
}

export function stop(state: TimerState): TimerState {
  return createInitialState();
}

export function complete(state: TimerState, longBreakInterval: number): { state: TimerState; shouldStartBreak: boolean; breakIsLong: boolean } {
  const newCompletedCount = state.phase === 'focus'
    ? state.completedFocusCount + 1
    : state.completedFocusCount;

  const shouldStartBreak = state.phase === 'focus';
  const breakIsLong = shouldStartBreak && newCompletedCount % longBreakInterval === 0;

  return {
    state: {
      ...state,
      phase: 'idle',
      remainingSeconds: 0,
      running: false,
      completedFocusCount: newCompletedCount,
    },
    shouldStartBreak,
    breakIsLong,
  };
}

export function handleSleepResume(
  state: TimerState,
  lastTickTimestamp: number,
  nowTimestamp: number,
): TimerState {
  if (!state.running) return state;
  const elapsedSeconds = Math.floor((nowTimestamp - lastTickTimestamp) / 1000);
  const newRemaining = Math.max(0, state.remainingSeconds - elapsedSeconds);
  return { ...state, remainingSeconds: newRemaining };
}
