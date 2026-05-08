import { prisma } from "@/lib/prisma";

export class TaskRepository {
  public async create(data: { description: string; dueDate?: Date | string | null; userId: string }) {
    return await prisma.task.create({
      data: {
        description: data.description,
        // Ensure the date is handled correctly
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
        // Explicitly connect the user using the userId field
        userId: data.userId 
      }
    });
  }
}