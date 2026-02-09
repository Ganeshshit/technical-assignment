import { Column } from "./column.model";
import { Task } from "../tasks/task.model";
import { Board } from "../boards/board.model";
import type {
  CreateColumnInput,
  UpdateColumnInput,
  ColumnResponse,
} from "./column.types";

function toColumnResponse(column: any): ColumnResponse {
  return {
    id: column._id.toString(),
    boardId: column.boardId,
    name: column.name,
    position: column.position,
    createdAt: column.createdAt,
    updatedAt: column.updatedAt,
  };
}

export async function createColumn(
  boardId: string,
  userId: string,
  input: CreateColumnInput,
): Promise<ColumnResponse | null> {
  // Verify board exists and belongs to user
  const board = await Board.findOne({
    _id: boardId,
    createdBy: userId,
  });

  if (!board) {
    return null;
  }

  // Get the next position if not provided
  let position = input.position;
  if (position === undefined) {
    const lastColumn = await Column.findOne({ boardId }).sort({ position: -1 });
    position = lastColumn ? lastColumn.position + 1 : 0;
  }

  const column = await Column.create({
    boardId,
    name: input.name,
    position,
  });

  return toColumnResponse(column);
}

export async function getColumnById(
  columnId: string,
  userId: string,
): Promise<ColumnResponse | null> {
  const column = await Column.findById(columnId);

  if (!column) {
    return null;
  }

  // Verify the column's board belongs to the user
  const board = await Board.findOne({
    _id: column.boardId,
    createdBy: userId,
  });

  if (!board) {
    return null;
  }

  return toColumnResponse(column);
}

export async function updateColumn(
  columnId: string,
  userId: string,
  input: UpdateColumnInput,
): Promise<ColumnResponse | null> {
  const column = await Column.findById(columnId);

  if (!column) {
    return null;
  }

  // Verify the column's board belongs to the user
  const board = await Board.findOne({
    _id: column.boardId,
    createdBy: userId,
  });

  if (!board) {
    return null;
  }

  // Update the column
  const updatedColumn = await Column.findByIdAndUpdate(
    columnId,
    { $set: input },
    { new: true },
  );

  if (!updatedColumn) {
    return null;
  }

  return toColumnResponse(updatedColumn);
}

export async function deleteColumn(
  columnId: string,
  userId: string,
): Promise<boolean> {
  const column = await Column.findById(columnId);

  if (!column) {
    return false;
  }

  // Verify the column's board belongs to the user
  const board = await Board.findOne({
    _id: column.boardId,
    createdBy: userId,
  });

  if (!board) {
    return false;
  }

  // Delete all tasks in this column
  await Task.deleteMany({ columnId });

  // Delete the column
  const result = await Column.deleteOne({ _id: columnId });

  return result.deletedCount > 0;
}

export async function getColumnsByBoardId(
  boardId: string,
  userId: string,
): Promise<ColumnResponse[]> {
  // Verify board belongs to user
  const board = await Board.findOne({
    _id: boardId,
    createdBy: userId,
  });

  if (!board) {
    return [];
  }

  const columns = await Column.find({ boardId }).sort({ position: 1 });

  return columns.map(toColumnResponse);
}
