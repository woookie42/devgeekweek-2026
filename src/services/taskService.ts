import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTasksByPriority,
} from "../store";
import { CreateTaskInput, UpdateTaskInput } from "../types";

export {
  getAllTasks,
  getTaskById,
  getTasksByPriority,
};

export function create(input: CreateTaskInput) {
  return createTask(input);
}

export function update(id: string, input: UpdateTaskInput) {
  return updateTask(id, input);
}

export function remove(id: string) {
  return deleteTask(id);
}
