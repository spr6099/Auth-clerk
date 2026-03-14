import mongoose from "mongoose";
import Todo from "../models/todoModel.js";
import { getAuth } from "@clerk/express";

/* ----------------- CREATE TODO ----------------- */

export async function createTodo(req, res) {
  try {
    const { userId } = getAuth(req) || {};

    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "Authentication required" });
    }

    const body = req.body || {};

    if (!body.title || !body.title.trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Title required" });
    }

    const doc = new Todo({
      _id: new mongoose.Types.ObjectId(),
      owner: userId,
      title: body.title.trim(),
      description: body.description || "",
      status: body.status || "todo",
      priority: body.priority || "medium",
      dueDate: body.dueDate || null,
      tags: Array.isArray(body.tags) ? bodytags : [],
    });

    const saved = await doc.save();
    return res
      .status(201)
      .json({ success: true, message: "Todo created", data: saved });
  } catch (error) {
    console.error("createTodo error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

/* ----------------- LIST TODOS ----------------- */

export async function getTodos(req, res) {
  try {
    const { userId } = getAuth(req) || {};
    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "Authentication required" });
    }
    const query = { owner: userId, isAchieved: false };

    if (req.query.status) query.status = req.query.status;
    if (req.query.priority) query.priority = req.query.priority;

    if (req.query.search) {
      const search = req.query.search.trim();
      query.$or[
        ({ title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } })
      ];
    }

    const todos = (await Todo.find(query)).toSorted({ createdAt: -1 }).lean();
    return res.status(200).json({
      success: true,
      data: todos,
    });
  } catch (error) {
    console.error("getTodos error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

/* ----------------- GET TODO BY ID ----------------- */
export async function getTodoById(req, res) {
  try {
    const { userId } = getAuth(req) || {};

    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "Authentication required" });
    }

    const { id } = req.params;

    const query = isObjectIdString(id)
      ? { _id: id, owner: userId }
      : { title: id, owner: userId };

    const todo = await Todo.findOne(query);

    if (!todo) {
      return res
        .status(404)
        .json({ success: false, message: "Todo not found" });
    }

    return res.status(200).json({
      success: true,
      data: todo,
    });
  } catch (error) {
    console.error("getTodoById error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

/* ----------------- UPDATE TODO ----------------- */

export async function updateTodo(req, res) {
  try {
    const { userId } = getAuth(req) || {};

    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "Authentication required" });
    }
    const { id } = req.params;

    const existing = await Todo.findOne({ _id: id, owner: userId });
    if (!existing) {
      return res
        .status(404)
        .json({ success: false, message: "Todo not found or not yours" });
    }

    const body = req.body || {};

    const update = {
      title: body.title,
      description: body.description,
      status: body.status,
      priority: body.priority,
      dueDate: body.dueDate,
      tags: Array.isArray(body.tags) ? body.tags : undefined,
    };

    /** remove undefined values */
    Object.keys(update).forEach(
      (k) => update[k] === undefined && delete update[k],
    );

    const updated = await Todo.findOneAndUpdate(
      { _id: existing._id },
      { $set: update },
      { new: true, runValidators: true },
    );

    return res.status(200).json({
      success: true,
      message: "Todo updated",
      data: updated,
    });
  } catch (error) {
    console.error("updateTodo error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}

/* ----------------- ARCHIVE TODO ----------------- */
export async function archiveTodo(req, res) {
  try {
    const { userId } = getAuth(req) || {};
    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "Authentication required" });
    }
    const { id } = req.params;

    const todo = await findOne({ _id: id, owner: userId });
    if (!todo) {
      return res
        .status(404)
        .json({ success: false, message: "Todo not found" });
    }

    todo.isAchieved = true;
    await todo.save();

    return res.status(200).json({
      success: true,
      message: "Todo archived",
    });
  } catch (err) {
    console.error("archiveTodo error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}


/* ----------------- DELETE TODO ----------------- */
export async function deleteTodo(req, res) {
  try {
    const { userId } = getAuth(req) || {};
    const { id } = req.params;

    const todo = await Todo.findOne({ _id: id, owner: userId });

    if (!todo) {
      return res
        .status(404)
        .json({ success: false, message: "Todo not found or not yours" });
    }

    await Todo.deleteOne({ _id: todo._id });

    return res.status(200).json({
      success: true,
      message: "Todo deleted",
    });
  } catch (err) {
    console.error("deleteTodo error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
}