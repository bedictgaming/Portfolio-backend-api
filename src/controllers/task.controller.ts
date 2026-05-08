import { Request, Response } from "express";
import { TaskRepository } from "@/repositories/task.repository";

// src/controllers/task.controller.ts
export class TaskController {
  private taskRepository = new TaskRepository();

  public createTask = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.id;
      const body = (req.body ?? {}) as any;
      const task = await this.taskRepository.create({
        ...body,
        dueDate: body.dueDate ? new Date(body.dueDate) : null,
        userId
      });
      res.status(201).json({ success: true, data: task });
    } catch (error) {
      console.error(error); // This will show the REAL error in your terminal
      res.status(500).json({ success: false, message: "Error creating task" });
    }
  };

  // Add these placeholders to stop the red lines in task.routes.ts
  public getUserTasks = async (req: Request, res: Response) => { /* implementation */ };
  public updateTask = async (req: Request, res: Response) => { /* implementation */ };
  public deleteTask = async (req: Request, res: Response) => { /* implementation */ };
}