import { Router } from "express";
import { protect, requireRole } from "../middleware/auth.js";
import { createTask, getTasks, updateStatus, getVolunteers } from "../controllers/taskController.js";

const router = Router();
router.use(protect);
router.get("/", getTasks);
router.post("/", requireRole("coordinator"), createTask);
router.patch("/:id/status", updateStatus);
router.get("/volunteers", requireRole("coordinator"), getVolunteers);

export default router;