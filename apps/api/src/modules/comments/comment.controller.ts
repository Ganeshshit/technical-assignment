import type { Request, Response } from "express";
import {
  createCommentSchema,
  updateCommentSchema,
  commentIdSchema,
  taskIdSchema,
} from "./comment.schema";
import * as commentService from "./comment.service";
import { sendError } from "../../errors";

export async function createCommentHandler(req: Request, res: Response) {
  try {
    const { taskId } = taskIdSchema.parse(req.params);
    const input = createCommentSchema.parse(req.body);
    const userId = req.user!.userId;

    const comment = await commentService.createComment(taskId, userId, input);

    if (!comment) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Task not found or access denied",
      });
    }

    res.status(201).json(comment);
  } catch (error) {
    throw error;
  }
}

export async function getTaskCommentsHandler(req: Request, res: Response) {
  try {
    const { taskId } = taskIdSchema.parse(req.params);
    const userId = req.user!.userId;

    const comments = await commentService.getTaskComments(taskId, userId);

    if (!comments) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Task not found or access denied",
      });
    }

    res.status(200).json(comments);
  } catch (error) {
    throw error;
  }
}

export async function updateCommentHandler(req: Request, res: Response) {
  try {
    const { commentId } = commentIdSchema.parse(req.params);
    const input = updateCommentSchema.parse(req.body);
    const userId = req.user!.userId;

    const comment = await commentService.updateComment(
      commentId,
      userId,
      input,
    );

    if (!comment) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Comment not found or access denied",
      });
    }

    res.status(200).json(comment);
  } catch (error) {
    throw error;
  }
}

export async function deleteCommentHandler(req: Request, res: Response) {
  try {
    const { commentId } = commentIdSchema.parse(req.params);
    const userId = req.user!.userId;

    const deleted = await commentService.deleteComment(commentId, userId);

    if (!deleted) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Comment not found or access denied",
      });
    }

    res.status(204).send();
  } catch (error) {
    throw error;
  }
}
