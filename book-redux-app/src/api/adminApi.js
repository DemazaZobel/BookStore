import axiosInstance from './axiosInstance';

export const fetchBooksAdmin = () => axiosInstance.get('/books?admin=true').then((res) => res.data);

export const addBookAdmin = (bookData) => axiosInstance.post('/books', bookData, {
  headers: { 'Content-Type': 'multipart/form-data' },
}).then((res) => res.data);

export const updateBookAdmin = (id, bookData) => axiosInstance.put(`/books/${id}`, bookData, {
  headers: { 'Content-Type': 'multipart/form-data' },
}).then((res) => res.data);

export const deleteBookAdmin = (id) => axiosInstance.delete(`/books/${id}`).then((res) => res.data);

export const fetchUsersAdmin = () => axiosInstance.get('/users').then((res) => res.data);

export const deleteUserAdmin = (id) => axiosInstance.delete(`/users/${id}`).then((res) => res.data);

export const fetchReviewsAdmin = () => axiosInstance.get('/reviews').then((res) => res.data);

export const deleteReviewAdmin = (id) => axiosInstance.delete(`/reviews/${id}`).then((res) => res.data);
