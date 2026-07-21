import { authenticate } from "../middleware/authMiddleware.js";
import express from "express";
import {
  googleAuth,
  getMe,
  emailAuth,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/google", googleAuth);
router.post("/email", emailAuth);
router.get("/me", authenticate, getMe);

export default router;
