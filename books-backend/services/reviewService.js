import { review, user } from "../models/index.js";

export const getReviewsByBookId = async (bookId) => {
  return await review.findAll({
    where: { bookId },
    include: { model: user, attributes: ["id", "name"] },
  });
};

export const addReview = async ({ userId, bookId, rating, comment }) => {
  // Optionally validate rating (1-5)
  if (rating < 1 || rating > 5) throw new Error("Rating must be between 1 and 5");

  const newReview = await review.create({
    userId,
    bookId,
    rating,
    comment,
  });

  return newReview;
};

export const updateReview = async (reviewId, userId, data) => {
  const existingReview = await review.findByPk(reviewId);
  if (!existingReview) throw new Error("Review not found");
  if (existingReview.userId !== userId) throw new Error("Unauthorized");

  if (data.rating && (data.rating < 1 || data.rating > 5))
    throw new Error("Rating must be between 1 and 5");

  await existingReview.update(data);
  return existingReview;
};

export const deleteReview = async (reviewId, userId) => {
  const existingReview = await review.findByPk(reviewId);
  if (!existingReview) throw new Error("Review not found");
  if (existingReview.userId !== userId) throw new Error("Unauthorized");

  await existingReview.destroy();
};
