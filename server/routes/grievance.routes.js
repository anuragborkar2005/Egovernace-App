import express from "express";
import { protect, authorize } from "../middleware/auth.middleware.js";
import {
  createGrievance,
  getMyGrievances,
  getGrievances,
  getGrievanceById,
  updateGrievanceStatus,
  assignGrievance,
} from "../controllers/grievance.controller.js";

export const grievanceRouter = express.Router();

grievanceRouter.route("/").post(protect, authorize("citizen"), createGrievance);

grievanceRouter
  .route("/my-grievances")
  .get(protect, authorize("citizen"), getMyGrievances);

grievanceRouter
  .route("/")
  .get(protect, authorize("officer", "admin"), getGrievances);

grievanceRouter
  .route("/:id")
  .get(protect, authorize("citizen", "officer", "admin"), getGrievanceById);

grievanceRouter
  .route("/:id/status")
  .put(protect, authorize("officer", "admin"), updateGrievanceStatus);

grievanceRouter
  .route("/:id/assign")
  .patch(protect, authorize("admin"), assignGrievance);
