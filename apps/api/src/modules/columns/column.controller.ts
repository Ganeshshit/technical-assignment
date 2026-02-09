import type { Request, Response } from "express";
import {
  createColumnSchema,
  updateColumnSchema,
  columnIdSchema,
} from "./column.schema";
import * as columnService from "./column.service";
import { sendError } from "../../errors";

export async function createColumnHandler(req: Request, res: Response) {
  try {
    const { boardId } = req.params;
    const input = createColumnSchema.parse(req.body);
    const userId = req.user!.userId;

    const column = await columnService.createColumn(boardId, userId, input);

    if (!column) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Board not found",
      });
    }

    res.status(201).json(column);
  } catch (error) {
    throw error;
  }
}

export async function getColumnHandler(req: Request, res: Response) {
  try {
    const { columnId } = columnIdSchema.parse(req.params);
    const userId = req.user!.userId;

    const column = await columnService.getColumnById(columnId, userId);

    if (!column) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Column not found",
      });
    }

    res.status(200).json(column);
  } catch (error) {
    throw error;
  }
}

export async function updateColumnHandler(req: Request, res: Response) {
  try {
    const { columnId } = columnIdSchema.parse(req.params);
    const input = updateColumnSchema.parse(req.body);
    const userId = req.user!.userId;

    const column = await columnService.updateColumn(columnId, userId, input);

    if (!column) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Column not found",
      });
    }

    res.status(200).json(column);
  } catch (error) {
    throw error;
  }
}

export async function deleteColumnHandler(req: Request, res: Response) {
  try {
    const { columnId } = columnIdSchema.parse(req.params);
    const userId = req.user!.userId;

    const deleted = await columnService.deleteColumn(columnId, userId);

    if (!deleted) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Column not found",
      });
    }

    res.status(204).send();
  } catch (error) {
    throw error;
  }
}
