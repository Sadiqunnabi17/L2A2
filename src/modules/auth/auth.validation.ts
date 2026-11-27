import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),

  email: z.string().email("Please provide a valid email"),

  password: z.string().min(6, "Password must be at least 6 characters"),

  role: z.enum(["attendee", "organizer"]).optional().default("attendee"),
});
