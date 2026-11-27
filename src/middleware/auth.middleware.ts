import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";
import { ne } from "zod/v4/locales/index.js";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("Authorization header missing or malformed", 401));
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return next(new AppError("Access Token is required", 401));
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return next(new AppError("JWT secret is not defined", 500));
  }

  try {
    const decoded = jwt.verify(token, secret);
    if (typeof decoded !== "object" || decoded === null) {
      return next(new AppError("Invalid token payload", 401));
    }

    if (typeof decoded.id !== "number") {
      return next(new AppError("Invalid user ID in token", 401));
    }

    if (decoded.role !== "attendee" && decoded.role !== "organizer") {
      return next(new AppError("Invalid user role", 403));
    }
    req.user = {
      id: decoded.id,
      role: decoded.role,
    };
  } catch (error) {
    return next(new AppError("Invalid or expired token", 401));
  }
  next();
};
