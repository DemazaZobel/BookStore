import { useMutation } from 'react-query';
import { loginUser, registerUser } from '../../api/authApi';

export const useLogin = () => {
  return useMutation(loginUser);
};

export const useRegister = () => {
  return useMutation(registerUser);
};
