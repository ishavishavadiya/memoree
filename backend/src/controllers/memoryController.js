import Memory from "../models/Memory.js";
import path from "path";

// CREATE memory
export const createMemory = async (req, res, next) => {
  try {
    const {
      title,
      description,
      unlockDate,
      capsuleType,
      receiverType,
      phoneNumbers,
      sendTime,
      personalMessage,
    } = req.body;

    if (!req.file) return res.status(400).json({ message: "File is required" });

    const memory = await Memory.create({
      user: req.user._id,
      title,
      description,
      unlockDate,
      capsuleType,
      receiverType,
      phoneNumbers,
      sendTime,
      personalMessage,
      filePath: req.file.path,
    });

    res.status(201).json({
      ...memory.toObject(),
      fileUrl: `/` + memory.filePath, // so frontend can display
    });
  } catch (err) {
    next(err);
  }
};

// GET all memories
export const getMemories = async (req, res, next) => {
  try {
    const memories = await Memory.find({ user: req.user._id }).sort({ createdAt: -1 });
    const memoriesWithUrl = memories.map((m) => ({
      ...m.toObject(),
      fileUrl: "/" + m.filePath,
    }));
    res.json(memoriesWithUrl);
  } catch (err) {
    next(err);
  }
};

// GET single memory
export const getMemoryById = async (req, res, next) => {
  try {
    const memory = await Memory.findById(req.params.id);
    if (!memory) return res.status(404).json({ message: "Memory not found" });
    if (memory.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    res.json({ ...memory.toObject(), fileUrl: "/" + memory.filePath });
  } catch (err) {
    next(err);
  }
};

// UPDATE memory
export const updateMemory = async (req, res, next) => {
  try {
    const memory = await Memory.findById(req.params.id);
    if (!memory) return res.status(404).json({ message: "Memory not found" });
    if (memory.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    // Only update provided fields
    const updates = {};
    const fields = ["title", "description", "unlockDate", "capsuleType", "receiverType", "phoneNumbers", "sendTime", "personalMessage"];
    fields.forEach((f) => {
      if (req.body[f] !== undefined && req.body[f] !== "") updates[f] = req.body[f];
    });

    if (req.file) updates.filePath = req.file.path;

    const updatedMemory = await Memory.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.json({ ...updatedMemory.toObject(), fileUrl: "/" + updatedMemory.filePath });
  } catch (err) {
    console.error("UpdateMemory Error:", err);
    res.status(500).json({ message: "Failed to update memory", error: err.message });
  }
};

// DELETE memory
export const deleteMemory = async (req, res, next) => {
  try {
    const memory = await Memory.findById(req.params.id);
    if (!memory) return res.status(404).json({ message: "Memory not found" });
    if (memory.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await Memory.deleteOne({ _id: req.params.id }); // FIXED: remove() -> deleteOne()
    res.json({ message: "Memory deleted successfully" });
  } catch (err) {
    next(err);
  }
};
