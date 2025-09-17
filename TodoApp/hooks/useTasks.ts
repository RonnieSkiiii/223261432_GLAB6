import { useCallback, useEffect, useMemo, useState } from 'react';
import { addTask as svcAdd, getTasks as svcGet, deleteTask as svcDelete } from '@/services/taskService';

export type Task = { id: string; text?: string; createdAt?: unknown };

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const list = await svcGet();
      setTasks(list);
    } catch (e) {
      setError((e as any)?.message ?? 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const add = useCallback(async (text: string) => {
    await svcAdd(text);
    await load();
  }, [load]);

  const remove = useCallback(async (id: string) => {
    await svcDelete(id);
    await load();
  }, [load]);

  return useMemo(() => ({ tasks, loading, error, reload: load, add, remove }), [tasks, loading, error, load, add, remove]);
}

export default useTasks;


