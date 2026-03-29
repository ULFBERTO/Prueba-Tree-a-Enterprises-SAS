import { apiClient } from './axios';
import { User, PaginatedResponse, UserFormData } from '@/types';

/** Lista usuarios */
export const getUsersApi = async (params: {
  offset?: number;
  limit?: number;
  active?: boolean;
}): Promise<PaginatedResponse<User>> => {
  const { data } = await apiClient.get('/users', { params });
  return { data: data.data, total: data.total, offset: data.offset, limit: data.limit };
};

/** Detalle de un usuario */
export const getUserApi = async (id: string): Promise<User> => {
  const { data } = await apiClient.get(`/users/${id}`);
  return data.data;
};

/** Crea un usuario */
export const createUserApi = async (form: UserFormData): Promise<User> => {
  const { data } = await apiClient.post('/users', form);
  return data.data;
};

/** Actualiza nombre y/o rol de un usuario */
export const updateUserApi = async (
  id: string,
  form: Partial<UserFormData>,
): Promise<User> => {
  const { data } = await apiClient.put(`/users/${id}`, form);
  return data.data;
};

/** Alterna el estado activo/inactivo de un usuario */
export const toggleUserActiveApi = async (id: string): Promise<User> => {
  const { data } = await apiClient.patch(`/users/${id}/toggle-active`);
  return data.data;
};
