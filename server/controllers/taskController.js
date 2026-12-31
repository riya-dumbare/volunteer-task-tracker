
import mongoose from "mongoose";
import Task from "../models/Task.js";
import User from "../models/User.js";

export async function createTask(req, res) {
  const { title, description, assignedTo, dueDate } = req.body ?? {};

  // Validate required fields
  if (!title?.trim()) {
    return res.status(400).json({ message: "Task title is required" });
  }

  // Validate due date
  const today = new Date().toISOString().slice(0, 10);

  const isDate =
    typeof dueDate === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(dueDate) &&
    !Number.isNaN(Date.parse(dueDate)) &&
    new Date(dueDate).toISOString().startsWith(dueDate);

  if (!isDate || dueDate < today) {
    return res.status(400).json({
      message: "Choose a valid future or current due date"
    });
  }

  // Validate assigned volunteer
  if (
    !mongoose.isValidObjectId(assignedTo) ||
    !(await User.exists({ _id: assignedTo, role: "volunteer" }))
  ) {
    return res.status(400).json({
      message: "Choose a valid volunteer"
    });
  }

  const task = await Task.create({
    title: title.trim(),
    description,
    assignedTo,
    dueDate
  });

  res.status(201).json(task);
}

export async function getTasks(req, res) {
  const filter =
    req.user.role === "coordinator"
      ? {}
      : { assignedTo: req.user.id };

  const tasks = await Task.find(filter)
    .populate("assignedTo", "name email")
    .sort("dueDate");

  res.json(tasks);
}

export async function updateStatus(req, res) {
  const task =
    mongoose.isValidObjectId(req.params.id) &&
    (await Task.findById(req.params.id));

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  if (
    req.user.role !== "coordinator" &&
    !task.assignedTo.equals(req.user.id)
  ) {
    return res.status(403).json({ message: "Not your task" });
  }

  const allowedStatuses = ["pending", "in-progress", "completed"];

  if (!allowedStatuses.includes(req.body?.status)) {
    return res.status(400).json({ message: "Invalid task status" });
  }

  task.status = req.body.status;

  await task.save();

  res.json(task);
}

export async function getVolunteers(req, res) {
  const volunteers = await User.find({ role: "volunteer" })
    .select("name email");

  res.json(volunteers);
}
