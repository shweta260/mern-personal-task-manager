import mongoose from "mongoose";
import { Task } from "../models/Task.js";

function createHttpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function validateTaskId(id) {
  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, "Invalid task ID");
  }
}

export async function getTasks(req, res) {
  const filter = {};

  if (req.query.status) {
    if (!["pending", "completed"].includes(req.query.status)) {
      throw createHttpError(400, "Status filter must be pending or completed");
    }
    filter.status = req.query.status;
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, data: tasks });
}

export async function getTask(req, res) {
  validateTaskId(req.params.id);
  const task = await Task.findById(req.params.id);

  if (!task) {
    throw createHttpError(404, "Task not found");
  }

  res.json({ success: true, data: task });
}

export async function createTask(req, res) {
  const task = await Task.create(req.body);
  res.status(201).json({ success: true, data: task });
}

export async function updateTask(req, res) {
  validateTaskId(req.params.id);

  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });

  if (!task) {
    throw createHttpError(404, "Task not found");
  }

  res.json({ success: true, data: task });
}

export async function deleteTask(req, res) {
  validateTaskId(req.params.id);
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    throw createHttpError(404, "Task not found");
  }

  res.json({ success: true, message: "Task deleted" });
}
