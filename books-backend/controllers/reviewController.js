import * as reviewService from "../services/reviewService.js";

export const getReviewsByBook = async (req, res) => {
  try {
    const reviews = await reviewService.getReviewsByBookId(req.params.bookId);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const addReview = async (req, res) => {
  try {
    const newReview = await reviewService.addReview({
      userId: req.user.id,
      bookId: req.params.bookId,
      rating: req.body.rating,
      comment: req.body.comment,
    });
    res.status(201).json(newReview);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateReview = async (req, res) => {
  try {
    const updatedReview = await reviewService.updateReview(
      req.params.reviewId,
      req.user.id,
      req.body
    );
    res.json(updatedReview);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteReview = async (req, res) => {
  try {
    await reviewService.deleteReview(req.params.reviewId, req.user.id);
    res.json({ message: "Review deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
