import express from "express";
import cors from "cors";
import helmet from "helmet";
import { authRouter } from "./modules/auth/auth.routes";
import { errorHandler } from "./middleware/error.middleware";
import { env } from "./config/env";
import { boardRouter } from "./modules/boards/board.routes";
import { standaloneColumnRouter } from "./modules/columns/column.routes";
import { standaloneTaskRouter, taskRouter } from "./modules/tasks/task.routes";
import {
  commentRouter,
  standaloneCommentRouter,
} from "./modules/comments/comment.routes";
import { authenticate } from "./middleware/auth.middleware";

export function createApp() {
  const app = express();
  //!Basic Security Headers
  app.disable("x-powered-by");
  app.use(helmet());

  //! CORS Configuration (Allow all in dev, restrict in prod)
  app.use(
    cors({
      origin: env.NODE_ENV === "production" ? ["http://localhost:5173/"] : "*",
      credentials: true,
    }),
  );

  //! Body Parser with size limit
  app.use(express.json({ limit: "1mb" }));

  //
  app.set("trust proxy", 1);

  app.get("/health", (_req, res) => {
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
    });
  });

  app.use("/api/auth", authRouter);
  app.use("/api/boards", boardRouter);
  app.use("/api/columns", standaloneColumnRouter);
  app.use("/api/tasks", standaloneTaskRouter);
  app.use("/api/comments", standaloneCommentRouter);
  // Nested routes for tasks under columns
  app.use("/api/columns/:columnId/tasks", authenticate, taskRouter);

  // Nested routes for comments under tasks
  app.use("/api/tasks/:taskId/comments", authenticate, commentRouter);
  app.use((_req, res) => {
    res.status(404).json({
      error: {
        code: "NOT_FOUND",
        message: "Route not found",
      },
    });
  });

  app.use(errorHandler);

  return app;
}
