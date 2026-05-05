import React, { createContext, useContext, useReducer, useState, ReactNode } from "react";
import taskReducer from "../utils/taskReducer";
import { getRecordsfromLocal } from "../../store/taskSlice"

interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

interface TasksContextType {
  tasks: Task[];
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
  task: Task | null;
  setTask: (task: Task | null) => void;
  message: string;
  setMessage: (message: string) => void;
}

export const TasksContext = createContext<TasksContextType | undefined>(undefined);
export const TasksDispatchContext = createContext<React.Dispatch<any> | undefined>(undefined);

const initialTasks = getRecordsfromLocal() || [];

interface TasksProviderProps {
  children: ReactNode;
}

export function TasksProvider({ children }: TasksProviderProps) {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);

  const [selectedTab, setSelectedTab] = useState("All");
  const [task, setTask] = useState<Task | null>(null);
  const [message, setMessage] = useState("");

  const contextObj: TasksContextType = {
    tasks,
    selectedTab,
    setSelectedTab,
    task,
    setTask,
    message,
    setMessage,
  };

  return (
    <TasksContext.Provider value={contextObj}>
      <TasksDispatchContext.Provider value={dispatch}>
        {children}
      </TasksDispatchContext.Provider>
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (context === undefined) {
    throw new Error("useTasks must be used within a TasksProvider");
  }
  return context;
}

export function useTasksDispatch() {
  const context = useContext(TasksDispatchContext);
  if (context === undefined) {
    throw new Error("useTasksDispatch must be used within a TasksProvider");
  }
  return context;
}