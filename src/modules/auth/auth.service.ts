import bcrypt from "bcrypt";
import { findUserByEmail, createUser } from "./auth.repository.js";
import { AppError } from "../../utils/AppError.js";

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
  userData.password = hashedPassword;

  return createUser({
    ...userData,
    password: hashedPassword,
  });
};
