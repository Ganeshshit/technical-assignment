import { Schema, model } from "mongoose";
import type { IComment } from "./comment.types";

const commentSchema = new Schema<IComment>(
  {
    taskId: {
      type: String,
      required: true,
      ref: "Task",
      index: true,
    },
    userId: {
      type: String,
      required: true,
      ref: "User",
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
  },
  {
    timestamps: true,
  },
);

// Index for efficient queries
commentSchema.index({ taskId: 1, createdAt: -1 });

export const Comment = model<IComment>("Comment", commentSchema);
