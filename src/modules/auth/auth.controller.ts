import type { Request, Response, NextFunction } from "express";
import { signupSchema } from "./auth.validation.js";
import { registerUser } from "./auth.service.js";

export async function signupController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const validatedData = signupSchema.parse(req.body);
    const user = await registerUser(validatedData);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (err) {
    next(err);
  }
}
