import { useQuery } from 'react-query';
import { fetchBooks } from '../../api/booksApi';

export const useBooks = (page, limit) => {
  return useQuery(['books', page, limit], () => fetchBooks(page, limit), {
    keepPreviousData: true, // helps with smooth pagination
  });
};













