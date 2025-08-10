import { useQuery, useMutation, useQueryClient } from 'react-query';
import { fetchBookById, fetchReviewsByBookId, postReview } from '../../api/booksApi';

export const useBookDetail = (bookId) =>
  useQuery(['book', bookId], () => fetchBookById(bookId));

export const useBookReviews = (bookId) =>
  useQuery(['reviews', bookId], () => fetchReviewsByBookId(bookId));

export const usePostReview = (bookId) => {
  const queryClient = useQueryClient();
  return useMutation(postReview, {
    onSuccess: () => {
      queryClient.invalidateQueries(['reviews', bookId]);
    },
  });
};
