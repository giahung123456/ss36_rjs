import axios from "axios";
import type { Task } from "../types/task";
// import { Task } from "../types/task";

const API_URL = "http://localhost:8080/tasks";

export async function getTasks(): Promise<Task[]> {
  const res = await axios.get<Task[]>(API_URL);
  return res.data;
}

export async function addTask(task: Omit<Task, "id">): Promise<Task> {
  const res = await axios.post<Task>(API_URL, task);
  return res.data;
}

export async function updateTask(id: number, updatedTask: Task): Promise<Task> {
  const res = await axios.put<Task>(`${API_URL}/${id}`, updatedTask);
  return res.data;
}

export async function deleteTask(id: number): Promise<void> {
  await axios.delete(`${API_URL}/${id}`);
}
