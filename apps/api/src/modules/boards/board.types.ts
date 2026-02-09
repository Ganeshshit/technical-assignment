import type { Document } from "mongoose";

export interface IBoard extends Document {
  _id: string;
  name: string;
  description?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export type BoardResponse = {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateBoardInput = {
  name: string;
  description?: string;
};

export type UpdateBoardInput = {
  name?: string;
  description?: string;
};
