import mongoose from "mongoose";
import Task from "../models/Task.js";
import User from "../models/User.js";

export async function createTask(req, res) {
  const { title, description, assignedTo, dueDate } = req.body ?? {};
  const today = new Date().toISOString().slice(0, 10);
  if (typeof dueDate !== "string" || Number.isNaN(Date.parse(dueDate)) || dueDate < today) {
    return res.status(400).json({ message: "Due date must be today or later (YYYY-MM-DD)" });
  }
  if (!mongoose.isValidObjectId(assignedTo) || !(await User.exists({ _id: assignedTo, role: "volunteer" }))) {
    return res.status(400).json({ message: "Choose a valid volunteer" });
  }
  const task = await Task.create({ title, description, assignedTo, dueDate });
  res.status(201).json(task);
}

export async function getTasks(req, res) {
  const filter = req.user.role === "coordinator" ? {} : { assignedTo: req.user.id };
  const tasks = await Task.find(filter).populate("assignedTo", "name email").sort("dueDate");
  res.json(tasks);
}

export async function updateStatus(req, res) {
  const task = mongoose.isValidObjectId(req.params.id) && (await Task.findById(req.params.id));
  if (!task) return res.status(404).json({ message: "Task not found" });
  if (req.user.role !== "coordinator" && !task.assignedTo.equals(req.user.id)) {
    return res.status(403).json({ message: "Not your task" });
  }
  task.status = req.body?.status;
  if (!task.status) return res.status(400).json({ message: "Status is required" });
  await task.save();
  res.json(task);
}

export async function getVolunteers(req, res) {
  res.json(await User.find({ role: "volunteer" }).select("name email"));
}