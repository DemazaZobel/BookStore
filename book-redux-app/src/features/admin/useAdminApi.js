import { useQuery, useMutation, useQueryClient } from 'react-query';
import {
  addBookAdmin,
  updateBookAdmin,
  deleteBookAdmin,
  fetchUsersAdmin,
  deleteUserAdmin,
  fetchReviewsAdmin,
  deleteReviewAdmin,
} from '../../api/adminApi';
import axiosInstance from '../../api/axiosInstance';

// Fetch books with optional search query
export const fetchBooksAdmin = (searchTerm = '') => {
  const query = searchTerm ? `?search=${encodeURIComponent(searchTerm)}` : '';
  return axiosInstance.get(`/books${query}`).then((res) => res.data);
};

export const useAdminBooks = (searchTerm = '') =>
  useQuery(['adminBooks', searchTerm], () => fetchBooksAdmin(searchTerm));

export const useAddBook = () => {
  const queryClient = useQueryClient();
  return useMutation(addBookAdmin, {
    onSuccess: () => queryClient.invalidateQueries('adminBooks'),
  });
};

export const useUpdateBook = () => {
  const queryClient = useQueryClient();
  return useMutation(({ id, data }) => updateBookAdmin(id, data), {
    onSuccess: () => queryClient.invalidateQueries('adminBooks'),
  });
};

export const useDeleteBook = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteBookAdmin, {
    onSuccess: () => queryClient.invalidateQueries('adminBooks'),
  });
};

export const useAdminUsers = () => useQuery('adminUsers', fetchUsersAdmin);

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteUserAdmin, {
    onSuccess: () => queryClient.invalidateQueries('adminUsers'),
  });
};

export const useAdminReviews = () => useQuery('adminReviews', fetchReviewsAdmin);

export const useDeleteReview = () => {
  const queryClient = useQueryClient();
  return useMutation(deleteReviewAdmin, {
    onSuccess: () => queryClient.invalidateQueries('adminReviews'),
  });
};
