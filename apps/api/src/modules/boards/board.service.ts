import { Board } from "./board.model";
import { Column } from "../columns/column.model";
import type {
  CreateBoardInput,
  UpdateBoardInput,
  BoardResponse,
} from "./board.types";

function toBoardResponse(board: any): BoardResponse {
  return {
    id: board._id.toString(),
    name: board.name,
    description: board.description,
    createdBy: board.createdBy,
    createdAt: board.createdAt,
    updatedAt: board.updatedAt,
  };
}

export async function createBoard(
  userId: string,
  input: CreateBoardInput,
): Promise<BoardResponse> {
  const board = await Board.create({
    name: input.name,
    description: input.description,
    createdBy: userId,
  });

  return toBoardResponse(board);
}

export async function getBoardById(
  boardId: string,
  userId: string,
): Promise<BoardResponse | null> {
  const board = await Board.findOne({
    _id: boardId,
    createdBy: userId,
  });

  if (!board) {
    return null;
  }

  return toBoardResponse(board);
}

export async function getUserBoards(userId: string): Promise<BoardResponse[]> {
  const boards = await Board.find({ createdBy: userId }).sort({
    createdAt: -1,
  });

  return boards.map(toBoardResponse);
}

export async function updateBoard(
  boardId: string,
  userId: string,
  input: UpdateBoardInput,
): Promise<BoardResponse | null> {
  const board = await Board.findOneAndUpdate(
    { _id: boardId, createdBy: userId },
    { $set: input },
    { new: true },
  );

  if (!board) {
    return null;
  }

  return toBoardResponse(board);
}

export async function deleteBoard(
  boardId: string,
  userId: string,
): Promise<boolean> {
  // Delete all columns associated with this board
  await Column.deleteMany({ boardId });

  const result = await Board.deleteOne({
    _id: boardId,
    createdBy: userId,
  });

  return result.deletedCount > 0;
}

export async function getBoardColumns(boardId: string, userId: string) {
  // First verify the board exists and belongs to the user
  const board = await Board.findOne({
    _id: boardId,
    createdBy: userId,
  });

  if (!board) {
    return null;
  }

  // Get columns with task count
  const columns = await Column.aggregate([
    {
      $match: { boardId: boardId },
    },
    {
      $lookup: {
        from: "tasks",
        localField: "_id",
        foreignField: "columnId",
        as: "tasks",
      },
    },
    {
      $addFields: {
        taskCount: { $size: "$tasks" },
      },
    },
    {
      $project: {
        tasks: 0,
      },
    },
    {
      $sort: { position: 1 },
    },
  ]);

  return columns.map((col) => ({
    id: col._id.toString(),
    boardId: col.boardId,
    name: col.name,
    position: col.position,
    taskCount: col.taskCount,
    createdAt: col.createdAt,
    updatedAt: col.updatedAt,
  }));
}
