import { describe, it, expect } from 'vitest';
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
} from '../timer';

describe('createInitialState', () => {
  it('returns idle state with zero values', () => {
    const s = createInitialState();
    expect(s.phase).toBe('idle');
    expect(s.remainingSeconds).toBe(0);
    expect(s.running).toBe(false);
    expect(s.completedFocusCount).toBe(0);
  });
});

describe('startFocus', () => {
  it('starts a focus session with correct duration', () => {
    const s = createInitialState();
    const next = startFocus(s, 25);
    expect(next.phase).toBe('focus');
    expect(next.remainingSeconds).toBe(25 * 60);
    expect(next.totalSeconds).toBe(25 * 60);
    expect(next.running).toBe(true);
  });
});

describe('tick', () => {
  it('decrements remainingSeconds by 1 when running', () => {
    let s = startFocus(createInitialState(), 25);
    s = tick(s);
    expect(s.remainingSeconds).toBe(25 * 60 - 1);
  });

  it('does not decrement when paused', () => {
    let s = startFocus(createInitialState(), 25);
    s = pause(s);
    s = tick(s);
    expect(s.remainingSeconds).toBe(25 * 60);
  });

  it('does not decrement below 0', () => {
    const s = { ...createInitialState(), phase: 'focus' as const, remainingSeconds: 0, running: true, totalSeconds: 60 };
    const next = tick(s);
    expect(next.remainingSeconds).toBe(0);
  });
});

describe('pause and resume', () => {
  it('pause stops running', () => {
    let s = startFocus(createInitialState(), 25);
    s = pause(s);
    expect(s.running).toBe(false);
  });

  it('resume starts running again', () => {
    let s = startFocus(createInitialState(), 25);
    s = pause(s);
    s = resume(s);
    expect(s.running).toBe(true);
  });

  it('resume on idle does nothing', () => {
    const s = resume(createInitialState());
    expect(s.running).toBe(false);
  });
});

describe('stop', () => {
  it('resets to idle', () => {
    let s = startFocus(createInitialState(), 25);
    s = stop(s);
    expect(s.phase).toBe('idle');
    expect(s.remainingSeconds).toBe(0);
    expect(s.running).toBe(false);
  });
});

describe('complete', () => {
  it('increments focus count and signals short break after first focus', () => {
    let s = startFocus(createInitialState(), 25);
    s.completedFocusCount = 0;
    const result = complete(s, 4);
    expect(result.state.completedFocusCount).toBe(1);
    expect(result.shouldStartBreak).toBe(true);
    expect(result.breakIsLong).toBe(false);
  });

  it('signals long break after 4th focus', () => {
    let s = startFocus(createInitialState(), 25);
    s.completedFocusCount = 3;
    const result = complete(s, 4);
    expect(result.state.completedFocusCount).toBe(4);
    expect(result.shouldStartBreak).toBe(true);
    expect(result.breakIsLong).toBe(true);
  });

  it('does not signal break when completing a break', () => {
    let s = startBreak(createInitialState(), 5, 15, 4);
    const result = complete(s, 4);
    expect(result.shouldStartBreak).toBe(false);
  });
});

describe('startBreak', () => {
  it('starts short break when not at interval', () => {
    const s = { ...createInitialState(), completedFocusCount: 1 };
    const next = startBreak(s, 5, 15, 4);
    expect(next.phase).toBe('shortBreak');
    expect(next.remainingSeconds).toBe(5 * 60);
  });

  it('starts long break at interval', () => {
    const s = { ...createInitialState(), completedFocusCount: 4 };
    const next = startBreak(s, 5, 15, 4);
    expect(next.phase).toBe('longBreak');
    expect(next.remainingSeconds).toBe(15 * 60);
  });
});

describe('handleSleepResume', () => {
  it('adjusts remaining time based on elapsed real time', () => {
    let s = startFocus(createInitialState(), 25);
    s = handleSleepResume(s, 100000, 160000);
    expect(s.remainingSeconds).toBe(25 * 60 - 60);
  });

  it('clamps remaining to 0', () => {
    let s = startFocus(createInitialState(), 1);
    s = handleSleepResume(s, 0, 120000);
    expect(s.remainingSeconds).toBe(0);
  });

  it('does nothing when not running', () => {
    const s = createInitialState();
    const next = handleSleepResume(s, 0, 60000);
    expect(next.remainingSeconds).toBe(0);
  });
});
