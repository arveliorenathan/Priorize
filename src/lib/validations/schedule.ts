import { z } from "zod";

export const CreateScheduleSchema = z.object({
  name: z.string().min(2, { message: "Schedule name must be at least 2 characters long." }),
  time: z.string().min(1, { message: "Time is required." }),
});
export type CreateSchedule = z.infer<typeof CreateScheduleSchema>;

export const EditScheduleSchema = CreateScheduleSchema.partial().extend({
  id: z.number(),
});
export type EditSchedule = z.infer<typeof EditScheduleSchema>;
