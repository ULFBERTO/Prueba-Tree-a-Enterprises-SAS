import { useEffect } from 'react';
import { useProductStore } from '@/store/productStore';
import { ProductQueryParams } from '@/api/products.api';

/**
 * Hook que carga productos al montar el componente.
 * @param params - parámetros opcionales de query (override de los del store)
 */
export const useProducts = (params?: ProductQueryParams) => {
  const { products, total, loading, error, filters, fetchProducts, setFilters } =
    useProductStore();

  useEffect(() => {
    fetchProducts(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { products, total, loading, error, filters, fetchProducts, setFilters };
};
