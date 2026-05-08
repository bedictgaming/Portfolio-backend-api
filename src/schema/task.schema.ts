import { z } from "zod";

export const createTaskSchema = z.object({
  body: z.object({
    description: z.string().min(3),
    dueDate: z.string().optional(),
  }),
});

export const updateTaskSchema = z.object({
  body: z.object({
    description: z.string().min(3).optional(),
    dueDate: z.string().optional(),
  }),
});