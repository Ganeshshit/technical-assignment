import { z } from "zod";

const priorityEnum = z.enum(["low", "medium", "high"]);

export const createTaskSchema = z.object({
  title: z
    .string()
    .min(1, "Task title is required")
    .max(200, "Task title is too long"),
  description: z.string().max(2000, "Description is too long").optional(),
  priority: priorityEnum.default("medium"),
  position: z.number().int().min(0).optional(),
});

export const updateTaskSchema = z.object({
  title: z
    .string()
    .min(1, "Task title is required")
    .max(200, "Task title is too long")
    .optional(),
  description: z.string().max(2000, "Description is too long").optional(),
  priority: priorityEnum.optional(),
  columnId: z.string().optional(),
  position: z.number().int().min(0).optional(),
});

export const taskIdSchema = z.object({
  taskId: z.string().min(1, "Task ID is required"),
});

export const tasksQuerySchema = z.object({
  search: z.string().optional(),
  page: z.string().optional(),
  limit: z.string().optional(),
  sort: z.enum(["createdAt", "priority"]).optional(),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type TaskIdParams = z.infer<typeof taskIdSchema>;
export type TasksQueryParams = z.infer<typeof tasksQuerySchema>;
