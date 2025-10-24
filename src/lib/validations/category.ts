import { z } from "zod";

export const CreateCategorySchema = z.object({
  name: z.string().min(2, { message: "Category name must be at least 2 characters long." }),
});

export type CreateCategory = z.infer<typeof CreateCategorySchema>;

export const EditCategorySchema = CreateCategorySchema.partial().extend({
  id: z.number(),
});

export type EditCategory = z.infer<typeof EditCategorySchema>;
