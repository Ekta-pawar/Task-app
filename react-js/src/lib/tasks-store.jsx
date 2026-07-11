import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { tasksApi } from "./api";
import { useAuth } from "./auth";

const TasksContext = createContext(null);

function normalize(task) {
  return {
    id: task._id,
    title: task.title,
    description: task.description || "",
    status: task.status,
    date: task.date,
  };
}

export function TasksProvider({ children }) {
  const { user, ready } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await tasksApi.getAll();
      setTasks(data.map(normalize));
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (ready && user) refresh();
    if (ready && !user) setTasks([]);
  }, [ready, user, refresh]);

  const addTask = async (input) => {
    const created = await tasksApi.create({
      title: input.title,
      description: input.description || "",
      status: input.status || "pending",
    });
    const task = normalize(created);
    setTasks((prev) => [task, ...prev]);
    return task;
  };

  const updateTask = async (id, input) => {
    const updated = await tasksApi.update(id, input);
    const task = normalize(updated);
    setTasks((prev) => prev.map((t) => (t.id === id ? task : t)));
    return task;
  };

  const removeTask = async (id) => {
    await tasksApi.remove(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <TasksContext.Provider value={{ tasks, loading, addTask, updateTask, removeTask, refresh }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used within a TasksProvider");
  return ctx;
}
