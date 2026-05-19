import { describe, it, expect, beforeEach, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

// Mock electron's app.getPath before importing store
vi.mock('electron', () => ({
  app: {
    getPath: vi.fn(() => path.join(os.tmpdir(), 'pomodoro-test')),
  },
}));

import { readData, writeData, AppData } from '../store';

const testDir = path.join(os.tmpdir(), 'pomodoro-test');
const testFile = path.join(testDir, 'data.json');

beforeEach(() => {
  if (fs.existsSync(testDir)) {
    fs.rmSync(testDir, { recursive: true, force: true });
  }
});

describe('readData', () => {
  it('returns default data when file does not exist (first run)', () => {
    const data = readData();
    expect(data.settings.focusDuration).toBe(25);
    expect(data.tasks).toEqual([]);
    expect(data.records).toEqual([]);
    expect(fs.existsSync(testFile)).toBe(true);
  });

  it('reads existing data correctly', () => {
    const existing: AppData = {
      tasks: [{ id: '1', title: 'Test', estimatedPomodoros: 2, completedPomodoros: 0, completed: false, createdAt: '2026-01-01' }],
      records: [],
      settings: {
        focusDuration: 30,
        shortBreakDuration: 5,
        longBreakDuration: 20,
        longBreakInterval: 4,
        notificationEnabled: false,
        tickSoundEnabled: true,
        language: 'en',
      },
    };
    fs.mkdirSync(testDir, { recursive: true });
    fs.writeFileSync(testFile, JSON.stringify(existing, null, 2));
    const data = readData();
    expect(data.settings.focusDuration).toBe(30);
    expect(data.tasks).toHaveLength(1);
  });

  it('recovers from corrupted JSON by creating backup and defaults', () => {
    fs.mkdirSync(testDir, { recursive: true });
    fs.writeFileSync(testFile, 'not valid json {{{');
    const data = readData();
    expect(data.settings.focusDuration).toBe(25);
    expect(fs.existsSync(testFile + '.bak')).toBe(true);
  });
});

describe('writeData', () => {
  it('writes data and reads it back', () => {
    const input: AppData = {
      tasks: [{ id: 'a', title: 'X', estimatedPomodoros: 1, completedPomodoros: 0, completed: false, createdAt: '2026-01-01' }],
      records: [{ id: 'r1', taskId: 'a', type: 'focus', duration: 25, startedAt: '2026-01-01T00:00:00Z', completedAt: '2026-01-01T00:25:00Z', interrupted: false }],
      settings: {
        focusDuration: 45,
        shortBreakDuration: 10,
        longBreakDuration: 30,
        longBreakInterval: 3,
        notificationEnabled: true,
        tickSoundEnabled: false,
        language: 'en',
      },
    };
    writeData(input);
    const raw = fs.readFileSync(testFile, 'utf-8');
    const parsed = JSON.parse(raw);
    expect(parsed.settings.focusDuration).toBe(45);
    expect(parsed.tasks).toHaveLength(1);
    expect(parsed.records).toHaveLength(1);
  });
});
