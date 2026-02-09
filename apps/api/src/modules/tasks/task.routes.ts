import { Router } from "express";
import * as taskController from "./task.controller";
import { authenticate } from "../../middleware/auth.middleware";

// Routes for /columns/:columnId/tasks
export const taskRouter = Router({ mergeParams: true });
taskRouter.use(authenticate);

taskRouter.get("/", taskController.getColumnTasksHandler);
taskRouter.post("/", taskController.createTaskHandler);

// Routes for /tasks/:taskId
export const standaloneTaskRouter = Router();
standaloneTaskRouter.use(authenticate);

standaloneTaskRouter.get("/:taskId", taskController.getTaskHandler);
standaloneTaskRouter.patch("/:taskId", taskController.updateTaskHandler);
standaloneTaskRouter.delete("/:taskId", taskController.deleteTaskHandler);
