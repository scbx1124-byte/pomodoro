import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('api', {
  // Timer controls
  startFocus: () => ipcRenderer.invoke('start-focus'),
  pauseTimer: () => ipcRenderer.invoke('pause-timer'),
  resumeTimer: () => ipcRenderer.invoke('resume-timer'),
  stopTimer: () => ipcRenderer.invoke('stop-timer'),
  getTimerState: () => ipcRenderer.invoke('get-timer-state'),
  setActiveTask: (taskId: string | null) => ipcRenderer.invoke('set-active-task', taskId),
  onTimerTick: (callback: (state: unknown) => void) => {
    const handler = (_event: Electron.IpcRendererEvent, state: unknown) => callback(state);
    ipcRenderer.on('timer-tick', handler);
    return () => { ipcRenderer.removeListener('timer-tick', handler); };
  },

  // Tasks
  getTasks: () => ipcRenderer.invoke('get-tasks'),
  addTask: (title: string, estimatedPomodoros: number) =>
    ipcRenderer.invoke('add-task', { title, estimatedPomodoros }),
  toggleTask: (id: string) => ipcRenderer.invoke('toggle-task', id),
  deleteTask: (id: string) => ipcRenderer.invoke('delete-task', id),

  // Records
  getRecords: (range: 'week' | 'month' | 'all') => ipcRenderer.invoke('get-records', range),

  // Settings
  getSettings: () => ipcRenderer.invoke('get-settings'),
  updateSettings: (partial: unknown) => ipcRenderer.invoke('update-settings', partial),
});
