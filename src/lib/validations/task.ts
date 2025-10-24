import { z } from "zod";

export const CreateTaskSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(5, "Description must be at least 5 characters"),
  category: z.number(),
  priority: z.enum(["HIGH", "MEDIUM", "LOW"]),
  status: z.enum(["DONE", "PENDING", "ON_PROGRESS", "CANCELED"]),
  dueDate: z.date(),
});

export type CreateTask = z.infer<typeof CreateTaskSchema>;

export const EditTaskSchema = CreateTaskSchema.partial().extend({
  id: z.number(),
});

export type EditTask = z.infer<typeof EditTaskSchema>;
