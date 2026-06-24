import { Router } from "express";
import * as healthController from "../controllers/healthController";
import * as taskController from "../controllers/taskController";

const router = Router();

router.get("/health", healthController.getHealthStatus);
router.get("/tasks", taskController.listTasks);
router.get("/tasks/by-priority", taskController.listTasksByPriority);
router.get("/tasks/:id", taskController.getTask);
router.post("/tasks", taskController.createTask);
router.patch("/tasks/:id", taskController.updateTask);
router.delete("/tasks/:id", taskController.deleteTask);

export default router;
