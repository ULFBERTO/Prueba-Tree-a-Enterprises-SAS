import { apiClient } from './axios';
import { Product, PaginatedResponse, ProductFormData } from '@/types';

export interface ProductQueryParams {
  offset?: number;
  limit?: number;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
}

/** Lista productos con paginación y filtros */
export const getProductsApi = async (
  params: ProductQueryParams,
): Promise<PaginatedResponse<Product>> => {
  // Elimina parámetros vacíos
  const clean = Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== '' && v !== undefined && v !== null),
  );
  const { data } = await apiClient.get('/products', { params: clean });
  return { data: data.data, total: data.total, offset: data.offset, limit: data.limit };
};

/** Detalle de un producto */
export const getProductApi = async (id: string): Promise<Product> => {
  const { data } = await apiClient.get(`/products/${id}`);
  return data.data;
};

/** Crea un nuevo producto */
export const createProductApi = async (form: ProductFormData): Promise<Product> => {
  const payload = {
    ...form,
    images: form.images ? [form.images] : [],
    price: Number(form.price),
    stock: Number(form.stock),
  };
  const { data } = await apiClient.post('/products', payload);
  return data.data;
};

/** Actualiza un producto existente */
export const updateProductApi = async (
  id: string,
  form: ProductFormData,
): Promise<Product> => {
  const payload = {
    ...form,
    images: form.images ? [form.images] : [],
    price: Number(form.price),
    stock: Number(form.stock),
  };
  const { data } = await apiClient.put(`/products/${id}`, payload);
  return data.data;
};

/** Elimina (soft delete) un producto */
export const deleteProductApi = async (id: string): Promise<void> => {
  await apiClient.delete(`/products/${id}`);
};
