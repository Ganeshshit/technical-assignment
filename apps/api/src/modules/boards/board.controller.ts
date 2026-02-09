import type { Request, Response } from "express";
import {
  createBoardSchema,
  updateBoardSchema,
  boardIdSchema,
} from "./board.schema";
import * as boardService from "./board.service";
import { sendError } from "../../errors";

export async function createBoardHandler(req: Request, res: Response) {
  try {
    const input = createBoardSchema.parse(req.body);
    const userId = req.user!.userId;

    const board = await boardService.createBoard(userId, input);
    res.status(201).json(board);
  } catch (error) {
    throw error;
  }
}

export async function getBoardHandler(req: Request, res: Response) {
  try {
    const { boardId } = boardIdSchema.parse(req.params);
    const userId = req.user!.userId;

    const board = await boardService.getBoardById(boardId, userId);

    if (!board) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Board not found",
      });
    }

    res.status(200).json(board);
  } catch (error) {
    throw error;
  }
}

export async function getUserBoardsHandler(req: Request, res: Response) {
  try {
    const userId = req.user!.userId;
    const boards = await boardService.getUserBoards(userId);
    res.status(200).json(boards);
  } catch (error) {
    throw error;
  }
}

export async function updateBoardHandler(req: Request, res: Response) {
  try {
    const { boardId } = boardIdSchema.parse(req.params);
    const input = updateBoardSchema.parse(req.body);
    const userId = req.user!.userId;

    const board = await boardService.updateBoard(boardId, userId, input);

    if (!board) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Board not found",
      });
    }

    res.status(200).json(board);
  } catch (error) {
    throw error;
  }
}

export async function deleteBoardHandler(req: Request, res: Response) {
  try {
    const { boardId } = boardIdSchema.parse(req.params);
    const userId = req.user!.userId;

    const deleted = await boardService.deleteBoard(boardId, userId);

    if (!deleted) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Board not found",
      });
    }

    res.status(204).send();
  } catch (error) {
    throw error;
  }
}

export async function getBoardColumnsHandler(req: Request, res: Response) {
  try {
    const { boardId } = boardIdSchema.parse(req.params);
    const userId = req.user!.userId;

    const columns = await boardService.getBoardColumns(boardId, userId);

    if (columns === null) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Board not found",
      });
    }

    res.status(200).json(columns);
  } catch (error) {
    throw error;
  }
}
