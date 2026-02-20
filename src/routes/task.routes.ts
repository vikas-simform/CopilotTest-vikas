import { Router } from "express";
import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "../controllers/task.controller";
import {
  validateCreateTask,
  validateUpdateTask,
} from "../middleware/taskValidation";

const router = Router();

// POST /tasks - Create a new task
router.post("/tasks", validateCreateTask, createTask);

// GET /tasks - Get all tasks
router.get("/tasks", getAllTasks);

// GET /tasks/:id - Get task by ID
router.get("/tasks/:id", getTaskById);

// PUT /tasks/:id - Update task by ID
router.put("/tasks/:id", validateUpdateTask, updateTask);

// DELETE /tasks/:id - Delete task by ID
router.delete("/tasks/:id", deleteTask);

export default router;
