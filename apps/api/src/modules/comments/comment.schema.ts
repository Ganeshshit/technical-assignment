import { z } from "zod";

export const createCommentSchema = z.object({
  content: z
    .string()
    .min(1, "Comment content is required")
    .max(1000, "Comment is too long"),
});

export const updateCommentSchema = z.object({
  content: z
    .string()
    .min(1, "Comment content is required")
    .max(1000, "Comment is too long"),
});

export const commentIdSchema = z.object({
  commentId: z.string().min(1, "Comment ID is required"),
});

export const taskIdSchema = z.object({
  taskId: z.string().min(1, "Task ID is required"),
});

export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>;
export type CommentIdParams = z.infer<typeof commentIdSchema>;
export type TaskIdParams = z.infer<typeof taskIdSchema>;
