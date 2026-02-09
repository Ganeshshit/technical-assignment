import { Task } from "./task.model";
import { Column } from "../columns/column.model";
import { Board } from "../boards/board.model";
import { Comment } from "../comments/comment.model";
import {
  getPaginationParams,
  createPaginatedResponse,
  getSkip,
  type PaginatedResponse,
} from "../../utils/pagination";
import type {
  CreateTaskInput,
  UpdateTaskInput,
  TaskResponse,
  TasksQueryParams,
} from "./task.types";

function toTaskResponse(task: any): TaskResponse {
  return {
    id: task._id.toString(),
    columnId: task.columnId,
    title: task.title,
    description: task.description,
    priority: task.priority,
    position: task.position,
    createdBy: task.createdBy,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  };
}

async function verifyColumnAccess(
  columnId: string,
  userId: string,
): Promise<boolean> {
  const column = await Column.findById(columnId);
  if (!column) return false;

  const board = await Board.findOne({
    _id: column.boardId,
    createdBy: userId,
  });

  return !!board;
}

export async function createTask(
  columnId: string,
  userId: string,
  input: CreateTaskInput,
): Promise<TaskResponse | null> {
  // Verify column access
  const hasAccess = await verifyColumnAccess(columnId, userId);
  if (!hasAccess) {
    return null;
  }

  // Get the next position if not provided
  let position = input.position;
  if (position === undefined) {
    const lastTask = await Task.findOne({ columnId }).sort({ position: -1 });
    position = lastTask ? lastTask.position + 1 : 0;
  }

  const task = await Task.create({
    columnId,
    title: input.title,
    description: input.description,
    priority: input.priority || "medium",
    position,
    createdBy: userId,
  });

  return toTaskResponse(task);
}

export async function getTaskById(
  taskId: string,
  userId: string,
): Promise<TaskResponse | null> {
  const task = await Task.findById(taskId);
  if (!task) return null;

  // Verify access through column
  const hasAccess = await verifyColumnAccess(task.columnId, userId);
  if (!hasAccess) return null;

  return toTaskResponse(task);
}

export async function getColumnTasks(
  columnId: string,
  userId: string,
  query: TasksQueryParams,
): Promise<PaginatedResponse<TaskResponse> | null> {
  // Verify column access
  const hasAccess = await verifyColumnAccess(columnId, userId);
  if (!hasAccess) {
    return null;
  }

  const params = getPaginationParams(query.page, query.limit);
  const skip = getSkip(params);

  // Build query
  const filter: any = { columnId };

  // Add search if provided
  if (query.search && query.search.trim()) {
    filter.$text = { $search: query.search.trim() };
  }

  // Build sort
  let sort: any = { position: 1 }; // Default sort
  if (query.sort === "createdAt") {
    sort = { createdAt: -1 };
  } else if (query.sort === "priority") {
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    sort = { priority: -1, createdAt: -1 };
  }

  // Execute query
  const [tasks, total] = await Promise.all([
    Task.find(filter).sort(sort).skip(skip).limit(params.limit),
    Task.countDocuments(filter),
  ]);

  const taskResponses = tasks.map(toTaskResponse);

  return createPaginatedResponse(taskResponses, total, params);
}

export async function updateTask(
  taskId: string,
  userId: string,
  input: UpdateTaskInput,
): Promise<TaskResponse | null> {
  const task = await Task.findById(taskId);
  if (!task) return null;

  // Verify access to current column
  const hasAccess = await verifyColumnAccess(task.columnId, userId);
  if (!hasAccess) return null;

  // If moving to a different column, verify access to new column
  if (input.columnId && input.columnId !== task.columnId) {
    const hasNewColumnAccess = await verifyColumnAccess(input.columnId, userId);
    if (!hasNewColumnAccess) return null;
  }

  // Update the task
  const updatedTask = await Task.findByIdAndUpdate(
    taskId,
    { $set: input },
    { new: true },
  );

  if (!updatedTask) return null;

  return toTaskResponse(updatedTask);
}

export async function deleteTask(
  taskId: string,
  userId: string,
): Promise<boolean> {
  const task = await Task.findById(taskId);
  if (!task) return false;

  // Verify access
  const hasAccess = await verifyColumnAccess(task.columnId, userId);
  if (!hasAccess) return false;

  // Delete all comments for this task
  await Comment.deleteMany({ taskId });

  // Delete the task
  const result = await Task.deleteOne({ _id: taskId });

  return result.deletedCount > 0;
}

export async function moveTask(
  taskId: string,
  userId: string,
  newColumnId: string,
  newPosition: number,
): Promise<TaskResponse | null> {
  const task = await Task.findById(taskId);
  if (!task) return null;

  // Verify access to both columns
  const hasOldAccess = await verifyColumnAccess(task.columnId, userId);
  const hasNewAccess = await verifyColumnAccess(newColumnId, userId);

  if (!hasOldAccess || !hasNewAccess) return null;

  // Update task
  task.columnId = newColumnId;
  task.position = newPosition;
  await task.save();

  return toTaskResponse(task);
}
