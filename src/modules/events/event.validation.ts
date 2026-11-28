import { object, z } from "zod";

export const createEventSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  category: z.string().min(1, "Category is required"),
  date: z.iso.datetime({
    error: "Date must be a valid ISO date",
  }),
  location: z.string().min(1, "Location is required"),
  total_seats: z
    .number()
    .int()
    .positive("Total seats must be a positive integer"),
  price: z.number().nonnegative("Price must be a non-negative number"),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;

export const updateEventSchema = z
  .object({
    title: z.string().min(1, "Title is required").optional(),
    description: z.string().min(1, "Description is required").optional(),
    category: z.string().min(1, "Category is required").optional(),
    date: z
      .string()
      .datetime({ message: "Date must be a valid ISO date" })
      .optional(),
    location: z.string().min(1, "Location is required").optional(),
    total_seats: z
      .number()
      .int()
      .positive("Total seats must be a positive integer")
      .optional(),
    price: z
      .number()
      .nonnegative("Price must be a non-negative number")
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for update",
  });

export type UpdateEventInput = z.infer<typeof updateEventSchema>;
