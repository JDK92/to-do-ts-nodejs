import { UuidAdapter } from "../plugins/uuid.adapter.js";
import { CreateTaskDto, TaskStatus } from "../types/task.types.js";

export class Task {
  id: string;
  name: string;
  status: TaskStatus;
  description?: string;
  createdAt: number;
  updatedAt: number;
  isArchived: boolean;
  isDeleted: boolean;

  constructor({ name, description = "" }: CreateTaskDto) {
    this.id = UuidAdapter.createId();
    this.name = name;
    this.status = TaskStatus.Pending;
    this.description = description;
    this.createdAt = Date.now();
    this.updatedAt = Date.now();
    this.isArchived = false;
    this.isDeleted = false;
  }
}
