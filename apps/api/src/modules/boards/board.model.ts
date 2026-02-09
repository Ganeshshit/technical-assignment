import { Schema, model } from "mongoose";
import type { IBoard } from "./board.types";

const boardSchema = new Schema<IBoard>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    createdBy: {
      type: String,
      required: true,
      ref: "User",
    },
  },
  {
    timestamps: true,
  },
);

// Indexes for efficient queries
boardSchema.index({ createdBy: 1, createdAt: -1 });

export const Board = model<IBoard>("Board", boardSchema);
