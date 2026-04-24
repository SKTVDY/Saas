import { useEffect, useState } from "react";
import { onValue, push, ref, remove, set, update } from "firebase/database";
import { realtimeDb, useFirebase } from "@/context/firebase";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
  order: number;
}

type StoredTask = Omit<Task, "id">;

const buildTaskPath = (uid: string) => `tasks/${uid}`;

export const useTasks = () => {
  const { user, loading: authLoading } = useFirebase();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) {
      return;
    }

    if (!user) {
      queueMicrotask(() => {
        setTasks([]);
        setLoading(false);
      });
      return;
    }

    const tasksRef = ref(realtimeDb, buildTaskPath(user.uid));

    return onValue(tasksRef, (snapshot) => {
      const value = snapshot.val() as Record<string, StoredTask> | null;

      if (!value) {
        setTasks([]);
        setLoading(false);
        return;
      }

      const nextTasks = Object.entries(value)
        .map(([id, task]) => ({
          id,
          ...task,
        }))
        .sort((a, b) => a.order - b.order);

      setTasks(nextTasks);
      setLoading(false);
    });
  }, [authLoading, user]);

  const addTask = async (title: string) => {
    if (!user) {
      return;
    }

    const taskRef = push(ref(realtimeDb, buildTaskPath(user.uid)));
    await set(taskRef, {
      title,
      completed: false,
      createdAt: Date.now(),
      order: tasks.length,
    });
  };

  const toggleTask = async (id: string, completed: boolean) => {
    if (!user) {
      return;
    }

    await update(ref(realtimeDb, `${buildTaskPath(user.uid)}/${id}`), {
      completed,
    });
  };

  const deleteTask = async (id: string) => {
    if (!user) {
      return;
    }

    await remove(ref(realtimeDb, `${buildTaskPath(user.uid)}/${id}`));

    const remainingTasks = tasks.filter((task) => task.id !== id);
    const orderUpdates: Record<string, number> = {};

    remainingTasks.forEach((task, index) => {
      orderUpdates[`${buildTaskPath(user.uid)}/${task.id}/order`] = index;
    });

    if (Object.keys(orderUpdates).length > 0) {
      await update(ref(realtimeDb), orderUpdates);
    }
  };

  const reorderTasks = async (startIndex: number, endIndex: number) => {
    if (!user) {
      return;
    }

    const reordered = [...tasks];
    const [moved] = reordered.splice(startIndex, 1);
    reordered.splice(endIndex, 0, moved);

    const updates: Record<string, number> = {};

    reordered.forEach((task, index) => {
      updates[`${buildTaskPath(user.uid)}/${task.id}/order`] = index;
    });

    await update(ref(realtimeDb), updates);
  };

  return {
    tasks,
    loading,
    addTask,
    toggleTask,
    deleteTask,
    reorderTasks,
    isCloudSyncEnabled: Boolean(user),
  };
};
