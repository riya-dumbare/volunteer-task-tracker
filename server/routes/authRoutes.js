import { Router } from "express";
import { register, login } from "../controllers/authController.js";
import { rateLimit } from "express-rate-limit";

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20
});

router.post("/register", limiter, register);
router.post("/login", limiter, login);

export default router;