import type { Document } from "mongoose";

export type Priority = "low" | "medium" | "high";

export interface ITask extends Document {
  _id: string;
  columnId: string;
  title: string;
  description?: string;
  priority: Priority;
  position: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export type TaskResponse = {
  id: string;
  columnId: string;
  title: string;
  description?: string;
  priority: Priority;
  position: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateTaskInput = {
  title: string;
  description?: string;
  priority?: Priority;
  position?: number;
};

export type UpdateTaskInput = {
  title?: string;
  description?: string;
  priority?: Priority;
  columnId?: string;
  position?: number;
};

export type TasksQueryParams = {
  search?: string;
  page?: number;
  limit?: number;
  sort?: "createdAt" | "priority";
};
