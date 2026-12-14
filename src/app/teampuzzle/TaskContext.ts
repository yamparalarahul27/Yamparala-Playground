import { createContext, type Dispatch, type SetStateAction } from "react";

export const emptyTask = { title: "", description: "", saved: false };
export const TaskContext = createContext<{
  task: typeof emptyTask;
  setTask: Dispatch<SetStateAction<typeof emptyTask>>;
}>({ task: emptyTask, setTask: () => {} });
