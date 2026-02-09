import type { Document } from "mongoose";

export interface IColumn extends Document {
  _id: string;
  boardId: string;
  name: string;
  position: number;
  createdAt: Date;
  updatedAt: Date;
}

export type ColumnResponse = {
  id: string;
  boardId: string;
  name: string;
  position: number;
  taskCount?: number;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateColumnInput = {
  name: string;
  position?: number;
};

export type UpdateColumnInput = {
  name?: string;
  position?: number;
};
