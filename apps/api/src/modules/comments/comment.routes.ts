import { Router } from "express";
import * as commentController from "./comment.controller";
import { authenticate } from "../../middleware/auth.middleware";

// Routes for /tasks/:taskId/comments
export const commentRouter = Router({ mergeParams: true });
commentRouter.use(authenticate);

commentRouter.get("/", commentController.getTaskCommentsHandler);
commentRouter.post("/", commentController.createCommentHandler);

// Routes for /comments/:commentId
export const standaloneCommentRouter = Router();
standaloneCommentRouter.use(authenticate);

standaloneCommentRouter.patch(
  "/:commentId",
  commentController.updateCommentHandler,
);
standaloneCommentRouter.delete(
  "/:commentId",
  commentController.deleteCommentHandler,
);
