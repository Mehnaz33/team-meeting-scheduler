import express from "express";
import Meeting from "../models/Meeting.js";
import { authMiddleware, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  try {
    const meetings = await Meeting.find()
      .populate("createdBy", "name email")
      .sort({ date: 1 });

    res.status(200).json({
      message: "Meetings retrieved successfully",
      meetings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", authMiddleware, adminOnly, async (req, res) => {
  try {
    const { title, date, time,location, participants, description } = req.body;

    if (!title || !date || !time || !participants) {
      return res.status(400).json({
        message: "Please provide title, date, time, and participants",
      });
    }

    const meeting = new Meeting({
      title,
      date,
      time,
      location,
      participants,
      description,
      createdBy: req.userId,
    });

    await meeting.save();
    await meeting.populate("createdBy", "name email");

    res.status(201).json({
      message: "Meeting created successfully",
      meeting,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/:id", authMiddleware, adminOnly, async (req, res) => {
  try {
    const { title, date, time,location, participants, description, status } = req.body;

    const meeting = await Meeting.findById(req.params.id);
    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    if (title) meeting.title = title;
    if (date) meeting.date = date;
    if (time) meeting.time = time;
     if (location) meeting.location = location; // ✅ added here
    if (participants) meeting.participants = participants;
    if (description) meeting.description = description;
    if (status) meeting.status = status;

    await meeting.save();
    await meeting.populate("createdBy", "name email");

    res.status(200).json({
      message: "Meeting updated successfully",
      meeting,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete("/:id", authMiddleware, adminOnly, async (req, res) => {
  try {
    const meeting = await Meeting.findByIdAndDelete(req.params.id);

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    res.status(200).json({
      message: "Meeting deleted successfully",
      meeting,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
