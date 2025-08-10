import { useQuery, useMutation, useQueryClient } from 'react-query';
import { fetchUserProfile, updateUserProfile } from '../../api/userApi';

export const useUserProfile = () => {
  return useQuery('userProfile', fetchUserProfile);
};

export const useUpdateUserProfile = () => {
  const queryClient = useQueryClient();
  return useMutation(updateUserProfile, {
    onSuccess: () => {
      queryClient.invalidateQueries('userProfile');
    },
  });
};
