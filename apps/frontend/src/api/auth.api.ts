import { apiClient } from './axios';
import { AuthUser, AuthTokens } from '@/types';

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

/** Login — devuelve tokens y datos del usuario */
export const loginApi = async (
  email: string,
  password: string,
): Promise<LoginResponse> => {
  const { data } = await apiClient.post('/auth/login', { email, password });
  return data.data;
};

/** Logout — invalida el refresh token en el servidor */
export const logoutApi = async (): Promise<void> => {
  await apiClient.post('/auth/logout');
};
