import { z } from "zod";

export const createColumnSchema = z.object({
  name: z
    .string()
    .min(1, "Column name is required")
    .max(100, "Column name is too long"),
  position: z.number().int().min(0).optional(),
});

export const updateColumnSchema = z.object({
  name: z
    .string()
    .min(1, "Column name is required")
    .max(100, "Column name is too long")
    .optional(),
  position: z.number().int().min(0).optional(),
});

export const columnIdSchema = z.object({
  columnId: z.string().min(1, "Column ID is required"),
});

export type CreateColumnInput = z.infer<typeof createColumnSchema>;
export type UpdateColumnInput = z.infer<typeof updateColumnSchema>;
export type ColumnIdParams = z.infer<typeof columnIdSchema>;
