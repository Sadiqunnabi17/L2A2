import jwt, { type SignOptions } from "jsonwebtoken";
import bcrypt from "bcrypt";
import { findUserByEmail, createUser } from "./auth.repository.js";
import { AppError } from "../../utils/AppError.js";
import type { LoginInput } from "./auth.validation.js";

export const registerUser = async (userData: {
  name: string;
  email: string;
  password: string;
  role: "attendee" | "organizer";
}) => {
  const existingUser = await findUserByEmail(userData.email);
  if (existingUser) {
    throw new AppError("User with this email already exists", 409);
  }

  const hashedPassword = await bcrypt.hash(userData.password, 10);

  return createUser({
    ...userData,
    password: hashedPassword,
  });
};

export const loginUser = async (loginData: LoginInput) => {
  const user = await findUserByEmail(loginData.email);
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isMatch = await bcrypt.compare(loginData.password, user.password);
  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  const secret = process.env.JWT_SECRET as string;
  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    secret,
    { expiresIn: process.env.JWT_EXPIRES_IN as SignOptions["expiresIn"] },
  );

  const { password, ...userWithoutPassword } = user;

  return {
    token,
    user: userWithoutPassword,
  };
};
