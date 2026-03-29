import { create } from 'zustand';
import { Product, ProductFilters } from '@/types';
import {
  getProductsApi,
  createProductApi,
  updateProductApi,
  deleteProductApi,
  ProductQueryParams,
} from '@/api/products.api';
import { ProductFormData } from '@/types';

interface ProductState {
  products: Product[];
  total: number;
  loading: boolean;
  error: string | null;
  filters: ProductFilters;
  setFilters: (filters: Partial<ProductFilters>) => void;
  fetchProducts: (params?: ProductQueryParams) => Promise<void>;
  createProduct: (form: ProductFormData) => Promise<void>;
  updateProduct: (id: string, form: ProductFormData) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  total: 0,
  loading: false,
  error: null,
  filters: { search: '', dateFrom: '', dateTo: '', offset: 0, limit: 10 },

  setFilters: (newFilters) =>
    set((state) => ({ filters: { ...state.filters, ...newFilters, offset: 0 } })),

  fetchProducts: async (params) => {
    set({ loading: true, error: null });
    try {
      const { filters } = get();
      const result = await getProductsApi(params ?? filters);
      set({ products: result.data, total: result.total, loading: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error al cargar productos';
      set({ error: message, loading: false });
    }
  },

  createProduct: async (form) => {
    await createProductApi(form);
    await get().fetchProducts();
  },

  updateProduct: async (id, form) => {
    await updateProductApi(id, form);
    await get().fetchProducts();
  },

  deleteProduct: async (id) => {
    await deleteProductApi(id);
    await get().fetchProducts();
  },
}));
