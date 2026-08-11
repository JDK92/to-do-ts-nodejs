import "dotenv/config";
import { Task } from "../models/task.js";
import { TaskStatus, CreateTaskDto } from "../types/task.types.js";
import { readFile, writeFile } from "fs/promises";

interface TaskRepositoryInterface {
  getAllTasks: () => Promise<Task[]>;
  getTasksByStatus: (status: TaskStatus) => Promise<Task[]>;
  getTaskById: (id: string) => Promise<Task>;
  postTask: ({ name, description }: CreateTaskDto) => Promise<Task>;
  updateTaskStatus: (id: string, status: TaskStatus) => Promise<Task>;
  archiveTaskById: (id: string) => Promise<Task>;
  restoreTaskById: (id: string) => Promise<Task>;
  archiveTasks: (ids: string[]) => Promise<Task[]>;
  restoreTasks: (ids: string[]) => Promise<Task[]>;
}

export class TaskRepository implements TaskRepositoryInterface {
  async getAllTasks() {
    const tasks: Task[] = JSON.parse(
      await readFile(`${process.env.DB!}`, "utf-8"),
    );

    return tasks;
  }

  async getTasksByStatus(status: TaskStatus) {
    const tasks: Task[] = await this.getAllTasks();

    const filteredTasks: Task[] = tasks.filter(
      (task) => task.status === status,
    );

    return filteredTasks;
  }

  async getTaskById(id: string) {
    const tasks = await this.getAllTasks();
    const task: Task | undefined = tasks.find((task) => task.id === id);

    if (!task) {
      throw new Error(`No task found with id: ${id}`);
    }

    return task;
  }

  async postTask({ name, description = "" }: CreateTaskDto) {
    const newTask = new Task({ name, description });
    const tasks = await this.getAllTasks();
    tasks.push(newTask);

    await writeFile(`${process.env.DB}`, JSON.stringify(tasks), "utf-8");

    return newTask;
  }

  async updateTaskStatus(id: string, status: TaskStatus) {
    const tasks: Task[] = await this.getAllTasks();
    const task: Task | undefined = tasks.find((task) => task.id === id);

    if (!task) {
      throw new Error(`No task found with id: ${id}`);
    }
    
    if (task.isDeleted) {
      throw new Error(`Cannot update the status of a deleted task.`)
    }

    task.status = status;
    task.updatedAt = Date.now();

    await writeFile(`${process.env.DB}`, JSON.stringify(tasks), "utf-8");

    return task;
  }

  async archiveTaskById(id: string) {
    const tasks: Task[] = await this.getAllTasks();
    const task: Task | undefined = tasks.find((task) => task.id === id);

    if (!task) {
      throw new Error(`No task found with id: ${id}`);
    }

    if (task.isDeleted) {
      throw new Error(`Cannot archive a deleted task.`)
    }

    if (task.isArchived) {
      throw new Error(`Task ${id} is already archived. Nothing happened`);
    }

    task.isArchived = true;
    task.updatedAt = Date.now();

    await writeFile(`${process.env.DB}`, JSON.stringify(tasks), "utf-8");

    return task;
  }

  async restoreTaskById(id: string) {
    const tasks: Task[] = await this.getAllTasks();
    const task: Task | undefined = tasks.find((task) => task.id === id);

    if (!task) {
      throw new Error(`Task not found with the following id: ${id}`);
    }

    if (!task.isArchived) {
      throw new Error(`Task ${id} is already restored. Nothing happened`);
    }

    if (task.isDeleted) {
      throw new Error(`Cannot restore a deleted task.`)
    }

    task.isArchived = false;
    task.updatedAt = Date.now();

    await writeFile(`${process.env.DB}`, JSON.stringify(tasks), "utf-8");

    return task;
  }

  async archiveTasks(ids: string[]) {
    if (ids.length === 0) {
      throw new Error("Array should not be empty.");
    }

    const archivedTasks: Task[] = [...tasks].map((task) => {
      return {
        ...task,
        isArchived: true,
        updatedAt: Date.now(),
      };
    });

    await writeFile(
      `${process.env.DB}`,
      JSON.stringify(archivedTasks),
      "utf-8",
    );

    return archivedTasks;
  }

  async restoreTasks(ids: string[]) {
    if (ids.length === 0) {
      throw new Error("Array should not be empty.");
    }

    const restoredTasks: Task[] = [...tasks].map((task) => {
      return {
        ...task,
        isArchived: false,
        updatedAt: Date.now(),
      };
    });

    await writeFile(
      `${process.env.DB}`,
      JSON.stringify(restoredTasks),
      "utf-8",
    );

    return restoredTasks;
  }
}
