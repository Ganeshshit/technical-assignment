import { Comment } from "./comment.model";
import { Task } from "../tasks/task.model";
import { Column } from "../columns/column.model";
import { Board } from "../boards/board.model";
import { User } from "../auth/auth.model";
import type {
  CreateCommentInput,
  UpdateCommentInput,
  CommentResponse,
} from "./comment.types";

async function toCommentResponse(comment: any): Promise<CommentResponse> {
  const user = await User.findById(comment.userId);

  return {
    id: comment._id.toString(),
    taskId: comment.taskId,
    userId: comment.userId,
    userName: user?.name || "Unknown User",
    content: comment.content,
    createdAt: comment.createdAt,
    updatedAt: comment.updatedAt,
  };
}

async function verifyTaskAccess(
  taskId: string,
  userId: string,
): Promise<boolean> {
  const task = await Task.findById(taskId);
  if (!task) return false;

  const column = await Column.findById(task.columnId);
  if (!column) return false;

  const board = await Board.findOne({
    _id: column.boardId,
    createdBy: userId,
  });

  return !!board;
}

export async function createComment(
  taskId: string,
  userId: string,
  input: CreateCommentInput,
): Promise<CommentResponse | null> {
  // Verify task access
  const hasAccess = await verifyTaskAccess(taskId, userId);
  if (!hasAccess) {
    return null;
  }

  const comment = await Comment.create({
    taskId,
    userId,
    content: input.content,
  });

  return toCommentResponse(comment);
}

export async function getTaskComments(
  taskId: string,
  userId: string,
): Promise<CommentResponse[] | null> {
  // Verify task access
  const hasAccess = await verifyTaskAccess(taskId, userId);
  if (!hasAccess) {
    return null;
  }

  const comments = await Comment.find({ taskId }).sort({ createdAt: 1 });

  return Promise.all(comments.map(toCommentResponse));
}

export async function updateComment(
  commentId: string,
  userId: string,
  input: UpdateCommentInput,
): Promise<CommentResponse | null> {
  const comment = await Comment.findOne({
    _id: commentId,
    userId, // Only the author can update
  });

  if (!comment) return null;

  // Verify task access
  const hasAccess = await verifyTaskAccess(comment.taskId, userId);
  if (!hasAccess) return null;

  comment.content = input.content;
  await comment.save();

  return toCommentResponse(comment);
}

export async function deleteComment(
  commentId: string,
  userId: string,
): Promise<boolean> {
  const comment = await Comment.findOne({
    _id: commentId,
    userId, // Only the author can delete
  });

  if (!comment) return false;

  // Verify task access
  const hasAccess = await verifyTaskAccess(comment.taskId, userId);
  if (!hasAccess) return false;

  const result = await Comment.deleteOne({ _id: commentId });

  return result.deletedCount > 0;
}
