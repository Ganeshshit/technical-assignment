import { Router } from "express";
import * as columnController from "./column.controller";
import { authenticate } from "../../middleware/auth.middleware";

export const columnRouter = Router({ mergeParams: true });

// All column routes require authentication
columnRouter.use(authenticate);

// Create column (POST /boards/:boardId/columns)
columnRouter.post("/", columnController.createColumnHandler);

// Column CRUD (these routes are for /columns/:columnId)
export const standaloneColumnRouter = Router();
standaloneColumnRouter.use(authenticate);

standaloneColumnRouter.get("/:columnId", columnController.getColumnHandler);
standaloneColumnRouter.patch(
  "/:columnId",
  columnController.updateColumnHandler,
);
standaloneColumnRouter.delete(
  "/:columnId",
  columnController.deleteColumnHandler,
);
