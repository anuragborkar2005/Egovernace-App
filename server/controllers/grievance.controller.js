import { Grievance } from "../models/grievance.model.js";
import { User } from "../models/user.model.js";

export const createGrievance = async (req, res) => {
  const { title, description, category } = req.body;
  try {
    const officer = await User.findOne({
      role: "officer",
      department: category,
    });

    const grievance = new Grievance({
      title,
      description,
      category,
      createdBy: req.user._id,
      assignedTo: officer ? officer._id : null,
    });

    const createdGrievance = await grievance.save();

    const io = req.app.get("socketio");
    io.emit("newGrievance", createdGrievance);

    res.status(201).json(createdGrievance);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const getGrievances = async (req, res) => {
  try {
    let grievances;
    if (req.user.role === "admin") {
      grievances = await Grievance.find({})
        .populate("createdBy", "name email")
        .populate("assignedTo", "name email");
    } else {
      grievances = await Grievance.find({ assignedTo: req.user._id }).populate(
        "createdBy",
        "name email"
      );
    }
    res.json(grievances);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const getMyGrievances = async (req, res) => {
  try {
    const grievances = await Grievance.find({
      createdBy: req.user._id,
    }).populate("assignedTo", "name department");
    res.json(grievances);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const getGrievanceById = async (req, res) => {
  try {
    const grievance = await Grievance.findById(req.params.id)
      .populate("createdBy", "name")
      .populate("assignedTo", "name");
    if (!grievance) {
      return res.status(404).json({ message: "Grievance not found" });
    }
    if (
      grievance.createdBy.toString() !== req.user._id.toString() &&
      req.user.role === "citizen"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }
    res.json(grievance);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const updateGrievanceStatus = async (req, res) => {
  const { status, remarks } = req.body;
  try {
    const grievance = await Grievance.findById(req.params.id);
    if (!grievance) {
      return res.status(404).json({ message: "Grievance not found" });
    }

    grievance.status = status;
    grievance.remarks = remarks || grievance.remarks;

    const updatedGrievance = await grievance.save();

    const io = req.app.get("socketio");
    io.emit("grievanceUpdated", updatedGrievance);

    res.json(updatedGrievance);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const assignGrievance = async (req, res) => {
  const { officerId } = req.body;
  try {
    const grievance = await Grievance.findById(req.params.id);
    if (!grievance) {
      return res.status(404).json({ message: "Grievance not found" });
    }
    const officer = await User.findById(officerId);
    if (!officer || officer.role !== "officer") {
      return res.status(400).json({ message: "Invalid officer ID" });
    }

    grievance.assignedTo = officerId;
    const updatedGrievance = await grievance.save();

    const io = req.app.get("socketio");
    io.emit("grievanceUpdated", updatedGrievance);

    res.json(updatedGrievance);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

export const escalateGrievances = async (io) => {
  try {
    const grievances = await Grievance.find({
      status: { $in: ["Pending", "In Progress"] },
    });

    const now = new Date();
    const admin = await User.findOne({ role: "admin" });

    for (const grievance of grievances) {
      const timeDiff =
        (now.getTime() - grievance.createdAt.getTime()) / (1000 * 60 * 60);

      if (timeDiff > grievance.sla) {
        grievance.escalationLevel += 1;
        if (admin) {
          grievance.assignedTo = admin._id;
        }
        grievance.remarks = `Grievance auto-escalated due to SLA breach. Level: ${grievance.escalationLevel}`;

        await grievance.save();

        console.log(`Grievance ${grievance._id} has been escalated.`);

        if (io) {
          io.emit("grievanceEscalated", grievance);
        }
      }
    }
  } catch (error) {
    console.error("Error during grievance escalation:", error);
  }
};
