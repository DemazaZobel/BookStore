import express from "express";
import { protect, admin } from "../middleware/auth.js";
import {
  getReviewsByBook,
  addReview,
  updateReview,
  deleteReview,
} from "../controllers/reviewController.js";

const router = express.Router({ mergeParams: true }); 
// mergeParams:true to access bookId from parent route if nested

// Public: list reviews for a book
router.get("/", getReviewsByBook);

// Protected: add review to a book
router.post("/", protect, addReview);

// Protected: update or delete own review
router.put("/:reviewId", protect, updateReview);
router.delete("/:reviewId", protect, deleteReview);

export default router;
