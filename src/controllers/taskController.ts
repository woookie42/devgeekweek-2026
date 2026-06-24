import { Request, Response } from "express";
import * as taskService from "../services/taskService";
import { Priority } from "../types";

const VALID_PRIORITIES: Priority[] = ["low", "medium", "high"];
const VALID_STATUSES = ["todo", "in-progress", "done"];

export function listTasks(_req: Request, res: Response) {
  res.json(taskService.getAllTasks());
}

export function listTasksByPriority(_req: Request, res: Response) {
  res.json(taskService.getTasksByPriority());
}

export function getTask(req: Request, res: Response) {
  const task = taskService.getTaskById(req.params.id);
  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.json(task);
}

export function createTask(req: Request, res: Response) {
  const { title, description, priority } = req.body;
  if (!title || typeof title !== "string") {
    res.status(400).json({ error: "title is required" });
    return;
  }
  if (priority && !VALID_PRIORITIES.includes(priority)) {
    res.status(400).json({ error: "Invalid priority" });
    return;
  }
  const task = taskService.create({ title, description, priority });
  res.status(201).json(task);
}

export function updateTask(req: Request, res: Response) {
  const { title, description, status, priority } = req.body;

  if (status && !VALID_STATUSES.includes(status)) {
    res.status(400).json({ error: "Invalid status" });
    return;
  }

  if (priority && !VALID_PRIORITIES.includes(priority)) {
    res.status(400).json({ error: "Invalid priority" });
    return;
  }

  const task = taskService.update(req.params.id, { title, description, status, priority });
  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.json(task);
}

export function deleteTask(req: Request, res: Response) {
  const deleted = taskService.remove(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  res.status(204).send();
}
