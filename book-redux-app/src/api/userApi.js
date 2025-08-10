import axiosInstance from './axiosInstance';

export const fetchUserProfile = async () => {
  const response = await axiosInstance.get('/users/me');
  return response.data;
};

export const updateUserProfile = async (profileData) => {
  const formData = new FormData();
  if (profileData.name) formData.append('name', profileData.name);
  if (profileData.email) formData.append('email', profileData.email);
  if (profileData.profilePicture) formData.append('profilePicture', profileData.profilePicture);

  const response = await axiosInstance.put('/users/me', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};
