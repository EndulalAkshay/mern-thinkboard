import express from "express";
import ratelimiter from "../middleware/rateLimiter.js";
import {
  createNote,
  getNoteById,
  deleteNote,
  getAllNotes,
  updateNote,
} from "../controllers/notesController.js";

const router = express.Router();

// Apply rate limiter to ALL routes below
router.use(ratelimiter);

router.get("/", getAllNotes);
router.get("/:id", getNoteById);
router.post("/", createNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;
