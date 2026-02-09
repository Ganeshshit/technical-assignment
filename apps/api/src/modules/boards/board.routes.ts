import { Router } from "express";
import * as boardController from "./board.controller";
import { authenticate } from "../../middleware/auth.middleware";
import { columnRouter } from "../columns/column.routes";

export const boardRouter = Router();

// All board routes require authentication
boardRouter.use(authenticate);

// Board CRUD
boardRouter.post("/", boardController.createBoardHandler);
boardRouter.get("/", boardController.getUserBoardsHandler);
boardRouter.get("/:boardId", boardController.getBoardHandler);
boardRouter.patch("/:boardId", boardController.updateBoardHandler);
boardRouter.delete("/:boardId", boardController.deleteBoardHandler);

// Board columns
boardRouter.get("/:boardId/columns", boardController.getBoardColumnsHandler);

// Nested column routes
boardRouter.use("/:boardId/columns", columnRouter);
