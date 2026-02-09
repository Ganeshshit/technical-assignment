import { Schema, model } from "mongoose";
import type { ITask, Priority } from "./task.types";

const taskSchema = new Schema<ITask>(
  {
    columnId: {
      type: String,
      required: true,
      ref: "Column",
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    position: {
      type: Number,
      required: true,
      default: 0,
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

// Compound indexes for efficient queries
taskSchema.index({ columnId: 1, position: 1 });
taskSchema.index({ columnId: 1, createdAt: -1 });
taskSchema.index({ columnId: 1, priority: -1 });
taskSchema.index({ title: "text", description: "text" }); // Text search

export const Task = model<ITask>("Task", taskSchema);
