import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";
import {
  createMemory,
  getMemories,
  getMemoryById,
  updateMemory,
  deleteMemory,
} from "../controllers/memoryController.js";

const router = express.Router();

// GET all memories
router.get("/", protect, getMemories);

// GET single memory
router.get("/:id", protect, getMemoryById);

// CREATE memory (with file upload)
router.post("/", protect, upload.single("file"), createMemory);

// UPDATE memory (with optional file upload)
router.put("/:id", protect, upload.single("file"), updateMemory);

// DELETE memory
router.delete("/:id", protect, deleteMemory);

export default router;
