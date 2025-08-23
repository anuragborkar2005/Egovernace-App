import mongoose from "mongoose";

const grievanceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ["Sanitation", "Electricity", "Infrastructure", "Water", "General"],
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved", "Rejected"],
      default: "Pending",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    remarks: { type: String, default: "" },
    escalationLevel: { type: Number, default: 0 },
    // SLA in hours
    sla: { type: Number, default: 48 }, // Default Service Level Agreement is 48 hours
  },
  { timestamps: true }
);

export const Grievance = mongoose.model("Grievance", grievanceSchema);
