import { useState, useEffect, useCallback } from 'react';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const load = useCallback(async () => {
    const t = await window.api.getTasks();
    setTasks(t);
  }, []);

  useEffect(() => { load(); }, [load]);

  const addTask = useCallback(async (title: string, estimatedPomodoros: number) => {
    await window.api.addTask(title, estimatedPomodoros);
    await load();
  }, [load]);

  const toggleTask = useCallback(async (id: string) => {
    await window.api.toggleTask(id);
    await load();
  }, [load]);

  const deleteTask = useCallback(async (id: string) => {
    await window.api.deleteTask(id);
    await load();
  }, [load]);

  return { tasks, addTask, toggleTask, deleteTask };
}
