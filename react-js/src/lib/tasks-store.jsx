import { createContext, useContext, useState } from "react";
import { tasks as initialTasks } from "@/data/tasks";

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(initialTasks);

  const addTask = (input) => {
    const task = {
      id: `t${Date.now()}`,
      title: input.title,
      description: input.description || "",
      status: input.status || "todo",
      priority: input.priority || "medium",
      tags: input.tags || [],
      dueDate: input.dueDate || new Date().toISOString().slice(0, 10),
      assignees: [],
      comments: 0,
      attachments: 0,
      progress: input.status === "done" ? 100 : 0,
    };
    setTasks((prev) => [task, ...prev]);
    return task;
  };

  return <TasksContext.Provider value={{ tasks, addTask }}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used within a TasksProvider");
  return ctx;
}
