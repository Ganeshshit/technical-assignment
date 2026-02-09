import { z } from "zod";

export const createBoardSchema = z.object({
  name: z
    .string()
    .min(1, "Board name is required")
    .max(100, "Board name is too long"),
  description: z.string().max(500, "Description is too long").optional(),
});

export const updateBoardSchema = z.object({
  name: z
    .string()
    .min(1, "Board name is required")
    .max(100, "Board name is too long")
    .optional(),
  description: z.string().max(500, "Description is too long").optional(),
});

export const boardIdSchema = z.object({
  boardId: z.string().min(1, "Board ID is required"),
});

export type CreateBoardInput = z.infer<typeof createBoardSchema>;
export type UpdateBoardInput = z.infer<typeof updateBoardSchema>;
export type BoardIdParams = z.infer<typeof boardIdSchema>;
