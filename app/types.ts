export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  description: string;
  dueDate: Date | undefined;
  priority: TaskPriority;
  completed: boolean;
}
