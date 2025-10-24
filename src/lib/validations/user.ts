import { z } from "zod";

export const LoginSchema = z.object({
  username: z.string().min(2, "Please input your username"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type Login = z.infer<typeof LoginSchema>;

export const CreateUserSchema = z
  .object({
    username: z.string().min(2, "Please input your username"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type CreateUser = z.infer<typeof CreateUserSchema>;

export const EditUserSchema = CreateUserSchema.partial().extend({
  id: z.number(),
});

export type EditUser = z.infer<typeof EditUserSchema>;
