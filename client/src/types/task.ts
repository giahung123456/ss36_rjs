export interface Task {
  id: number;
  taskName: string;
  completed: boolean;
  priority: "High" | "Medium" | "Low";
}
