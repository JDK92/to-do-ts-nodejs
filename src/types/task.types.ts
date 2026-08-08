export enum TaskStatus {
  Pending = "PENDING",
  InProgress = "IN PROGRESS",
  Done = "DONE",
}

export interface CreateTaskDto {
  name: string;
  description?: string;
}
