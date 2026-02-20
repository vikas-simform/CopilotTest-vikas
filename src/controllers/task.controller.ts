import { Request, Response, NextFunction } from "express";
import { taskStore } from "../store/taskStore";
import { CreateTaskRequest, UpdateTaskRequest } from "../models/task.model";

// Create a new task
export const createTask = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const { title, description, dueDate, priority }: CreateTaskRequest =
      req.body;

    // Validation is handled by middleware
    const task = taskStore.create(title, description, dueDate, priority);

    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// Get all tasks
export const getAllTasks = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const tasks = taskStore.getAll();

    res.status(200).json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// Get task by ID
export const getTaskById = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const { id } = req.params;
    const task = taskStore.getById(id);

    if (!task) {
      const error = new Error("Task not found");
      (error as any).statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// Update task by ID
export const updateTask = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const { id } = req.params;
    const updates: UpdateTaskRequest = req.body;

    // Check if task exists
    const existingTask = taskStore.getById(id);
    if (!existingTask) {
      const error = new Error("Task not found");
      (error as any).statusCode = 404;
      throw error;
    }

    // Prevent editing completed tasks
    if (existingTask.completed) {
      const error = new Error("Completed tasks cannot be modified");
      (error as any).statusCode = 400;
      throw error;
    }

    // Prepare updates (validation handled by middleware)
    const cleanUpdates: any = {};
    if (updates.title !== undefined) cleanUpdates.title = updates.title;
    if (updates.description !== undefined)
      cleanUpdates.description = updates.description;
    if (updates.completed !== undefined)
      cleanUpdates.completed = updates.completed;
    if (updates.priority !== undefined)
      cleanUpdates.priority = updates.priority;
    if (updates.dueDate !== undefined)
      cleanUpdates.dueDate = new Date(updates.dueDate);

    const updatedTask = taskStore.update(id, cleanUpdates);

    res.status(200).json({
      success: true,
      data: updatedTask,
    });
  } catch (error) {
    next(error);
  }
};

// Delete task by ID
export const deleteTask = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const { id } = req.params;
    const deleted = taskStore.delete(id);

    if (!deleted) {
      const error = new Error("Task not found");
      (error as any).statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
