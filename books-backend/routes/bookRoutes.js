import express from "express";
import { protect, admin } from "../middleware/auth.js";
import upload from "../middleware/uploads.js";
import {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/bookController.js";

const router = express.Router();

// Public
router.get("/", getBooks);
router.get("/:id", getBookById);

// Admin only
router.post("/", protect, admin, upload.single("image"), createBook);
router.put("/:id", protect, admin, upload.single("image"), updateBook);
router.delete("/:id", protect, admin, deleteBook);

export default router;
