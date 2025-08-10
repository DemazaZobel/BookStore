import axiosInstance from './axiosInstance';

// Fetch books with pagination
export const fetchBooks = async (page = 1, limit = 10) => {
  const response = await axiosInstance.get('/books', {
    params: { page, limit },
  });
  return response.data; // assuming API returns { data: [...], total, page, limit }
};
// Fetch single book details by ID
export const fetchBookById = async (bookId) => {
    const response = await axiosInstance.get(`/books/${bookId}`);
    return response.data;
  };
  
  // Fetch reviews for a book
  export const fetchReviewsByBookId = async (bookId) => {
    const response = await axiosInstance.get(`/books/${bookId}/reviews`);
    return response.data;
  };
  
  // Post a review for a book
  export const postReview = async ({ bookId, rating, comment }) => {
    const response = await axiosInstance.post(`/books/${bookId}/reviews`, { rating, comment });
    return response.data;
  };
  