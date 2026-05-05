import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Task {
  id: number;
  title: string;
  isCompleted: boolean;
}

interface TaskState {
  item: Task[];
  task: Task | null;
  filter: string;
}

const initialState: TaskState = {
  item: [],
  task: null,
  filter: 'All',
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<{ title: string }>) => {
      const tasks = Array.isArray(state.item) ? state.item : []; // Ensure tasks is an array
      const taskId = tasks.length > 0 ? Math.max(...tasks.map((item) => item.id)) + 1 : 1;
      const newItem: Task = { id: taskId, title: action.payload.title, isCompleted: false };
      state.item = [...tasks, newItem]; // Directly assign the new array
    },
    updateTask: (state, action: PayloadAction<{ id: number; title: string; isCompleted: boolean }>) => {
      const tasks = Array.isArray(state.item) ? state.item : []; // Ensure tasks is an array
      state.item = tasks.map(item => item.id === action.payload.id ? { ...item, title: action.payload.title, isCompleted: action.payload.isCompleted } : item);
    },
    deleteTask: (state, action: PayloadAction<{ id: number }>) => {
      const tasks = Array.isArray(state.item) ? state.item : []; // Ensure tasks is an array
      state.item = tasks.filter(item => item.id !== action.payload.id); // Filter out the task
    },
    setTask: (state, action: PayloadAction<Task | null>) => {
      state.task = action.payload;
    },
    setFilter: (state, action: PayloadAction<string>) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, updateTask, deleteTask, setTask, setFilter } = taskSlice.actions;
export default taskSlice.reducer;