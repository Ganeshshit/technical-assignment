import { Schema, model } from "mongoose";
import type { IColumn } from "./column.types";

const columnSchema = new Schema<IColumn>(
  {
    boardId: {
      type: String,
      required: true,
      ref: "Board",
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    position: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes for efficient queries
columnSchema.index({ boardId: 1, position: 1 });

export const Column = model<IColumn>("Column", columnSchema);
