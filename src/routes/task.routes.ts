import { Router } from "express";
import { TaskController } from "@/controllers/task.controller";
import { AuthMiddleware } from "@/middlewares/auth-middleware";
import { validateSchema } from "@/middlewares/validate-schema";
import { createTaskSchema, updateTaskSchema } from "@/schema/task.schema";


const router = Router();
const taskController = new TaskController();
const auth = new AuthMiddleware();

// All Task routes are private to the logged-in user
router.get("/v1/", auth.execute, taskController.getUserTasks);
router.post("/v1/create", auth.execute, validateSchema(createTaskSchema), taskController.createTask);
router.patch("/v1/:id", auth.execute, validateSchema(updateTaskSchema), taskController.updateTask);
router.delete("/v1/:id", auth.execute, taskController.deleteTask);

export default router;  