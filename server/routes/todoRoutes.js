import express from "express";
import {
  archiveTodo,
  createTodo,
  deleteTodo,
  getTodoById,
  getTodos,
  updateTodo,
} from "../controllers/todoController.js";
import { requireAuth } from "@clerk/express";

const router = express.Router();

router.use(requireAuth());

router.post("/todos", createTodo);
router.get("/todos", getTodos);
router.get("/todos/:id", getTodoById);
router.put("/todos/:id", updateTodo);
router.patch("/todos/:id/archive", archiveTodo);
router.delete("/todos/:id", deleteTodo);

export default router;
