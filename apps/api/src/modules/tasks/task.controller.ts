import type { Request, Response } from "express";
import {
  createTaskSchema,
  updateTaskSchema,
  taskIdSchema,
  tasksQuerySchema,
} from "./task.schema";
import * as taskService from "./task.service";
import { sendError } from "../../errors";

export async function createTaskHandler(req: Request, res: Response) {
  try {
    const { columnId } = req.params;
    const input = createTaskSchema.parse(req.body);
    const userId = req.user!.userId;

    const task = await taskService.createTask(columnId, userId, input);

    if (!task) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Column not found or access denied",
      });
    }

    res.status(201).json(task);
  } catch (error) {
    throw error;
  }
}

export async function getTaskHandler(req: Request, res: Response) {
  try {
    const { taskId } = taskIdSchema.parse(req.params);
    const userId = req.user!.userId;

    const task = await taskService.getTaskById(taskId, userId);

    if (!task) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Task not found or access denied",
      });
    }

    res.status(200).json(task);
  } catch (error) {
    throw error;
  }
}

export async function getColumnTasksHandler(req: Request, res: Response) {
  try {
    const { columnId } = req.params;
    const query = tasksQuerySchema.parse(req.query);
    const userId = req.user!.userId;

    const result = await taskService.getColumnTasks(columnId, userId, query);

    if (!result) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Column not found or access denied",
      });
    }

    res.status(200).json(result);
  } catch (error) {
    throw error;
  }
}

export async function updateTaskHandler(req: Request, res: Response) {
  try {
    const { taskId } = taskIdSchema.parse(req.params);
    const input = updateTaskSchema.parse(req.body);
    const userId = req.user!.userId;

    const task = await taskService.updateTask(taskId, userId, input);

    if (!task) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Task not found or access denied",
      });
    }

    res.status(200).json(task);
  } catch (error) {
    throw error;
  }
}

export async function deleteTaskHandler(req: Request, res: Response) {
  try {
    const { taskId } = taskIdSchema.parse(req.params);
    const userId = req.user!.userId;

    const deleted = await taskService.deleteTask(taskId, userId);

    if (!deleted) {
      return sendError(res, 404, {
        code: "NOT_FOUND",
        message: "Task not found or access denied",
      });
    }

    res.status(204).send();
  } catch (error) {
    throw error;
  }
}
