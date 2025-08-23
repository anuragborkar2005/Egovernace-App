import express from "express";

import { protect } from "../middleware/auth.middleware.js";
import {
  registerUser,
  loginUser,
  getMe,
} from "../controllers/auth.controller.js";

export const authRouter = express.Router();
authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);
authRouter.get("/me", protect, getMe);
