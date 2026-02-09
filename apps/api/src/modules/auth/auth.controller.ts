import type { Request, Response, NextFunction } from "express";
import { registerSchema, loginSchema } from "./auth.schema";
import * as authService from "./auth.service";
import { sendError } from "../../errors";

//! REGISTER

export async function registerHandler(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const input = registerSchema.parse(req.body);

    const result = await authService.register(input);

    return res.status(201).json(result);
  } catch (error) {
    return next(error);
  }
}

//! LOGIN

export async function loginHandler(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const input = loginSchema.parse(req.body);

    const result = await authService.login(input);

    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}
export async function getProfileHandler(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return sendError(res, 401, {
        code: "UNAUTHORIZED",
        message: "Unauthorized",
      });
    }
    const userProfile = await authService.getUserProfile(userId);
    return res.status(200).json(userProfile);
  } catch (error) {
    return next(error);
  }
}

export async function updateProfileHandler(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return sendError(res, 401, {
        code: "UNAUTHORIZED",
        message: "Unauthorized",
      });
    }
    const updateData = req.body;
    const updatedProfile = await authService.updateUserProfile(
      userId,
      updateData,
    );
    return res.status(200).json(updatedProfile);
  } catch (error) {
    return next(error);
  }
}
