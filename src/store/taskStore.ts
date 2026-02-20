import { Task } from "../models/task.model";

class TaskStore {
  private tasks: Task[] = [];
  private nextId = 1;

  // Generate a simple unique ID
  private generateId(): string {
    return `task_${this.nextId++}`;
  }

  // Create a new task
  create(
    title: string,
    description?: string,
    dueDate?: string,
    priority?: "low" | "medium" | "high",
  ): Task {
    const task: Task = {
      id: this.generateId(),
      title,
      description,
      completed: false,
      priority,
      dueDate: dueDate ? new Date(dueDate) : undefined,
      createdAt: new Date(),
    };

    this.tasks.push(task);
    return task;
  }

  // Get all tasks
  getAll(): Task[] {
    const tasks = [...this.tasks];

    // Sort by dueDate in ascending order (tasks without dueDate appear at the end)
    return tasks.sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate.getTime() - b.dueDate.getTime();
    });
  }

  // Get task by ID
  getById(id: string): Task | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  // Update task by ID
  update(id: string, updates: Partial<Task>): Task | null {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);

    if (taskIndex === -1) {
      return null;
    }

    // Update the task while preserving id and createdAt
    this.tasks[taskIndex] = {
      ...this.tasks[taskIndex],
      ...updates,
      id: this.tasks[taskIndex].id,
      createdAt: this.tasks[taskIndex].createdAt,
    };

    return this.tasks[taskIndex];
  }

  // Delete task by ID
  delete(id: string): boolean {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);

    if (taskIndex === -1) {
      return false;
    }

    this.tasks.splice(taskIndex, 1);
    return true;
  }
}

// Export a singleton instance
export const taskStore = new TaskStore();
