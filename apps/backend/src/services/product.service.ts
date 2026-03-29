import { Product } from '../models/Product';
import { ProductFilters, PaginatedResponse, IProduct } from '../types';
import { AppError } from '../middlewares/error.middleware';

/**
 * Lista productos con paginación, búsqueda por título y filtro de fechas.
 */
export const listProducts = async (
  filters: ProductFilters,
): Promise<PaginatedResponse<IProduct>> => {
  const { offset = 0, limit = 10, search, dateFrom, dateTo } = filters;

  // Construcción dinámica del query
  const query: Record<string, unknown> = { status: 'active' };

  if (search && search.trim()) {
    query.title = { $regex: search.trim(), $options: 'i' };
  }

  if (dateFrom || dateTo) {
    query.creationAt = {};
    if (dateFrom) (query.creationAt as Record<string, unknown>).$gte = new Date(dateFrom);
    if (dateTo) (query.creationAt as Record<string, unknown>).$lte = new Date(dateTo);
  }

  const [data, total] = await Promise.all([
    Product.find(query)
      .sort({ creationAt: -1 })
      .skip(Number(offset))
      .limit(Number(limit)),
    Product.countDocuments(query),
  ]);

  return { data, total, offset: Number(offset), limit: Number(limit) };
};

/** Obtiene un producto por ID. Lanza 404 si no existe. */
export const getProductById = async (id: string): Promise<IProduct> => {
  const product = await Product.findById(id);
  if (!product) {
    throw new AppError('Producto no encontrado', 404);
  }
  return product;
};

/** Crea un nuevo producto. */
export const createProduct = async (
  data: Partial<IProduct>,
): Promise<IProduct> => {
  const product = await Product.create(data);
  return product;
};

/** Actualiza un producto existente. */
export const updateProduct = async (
  id: string,
  data: Partial<IProduct>,
): Promise<IProduct> => {
  const product = await Product.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    throw new AppError('Producto no encontrado', 404);
  }
  return product;
};

/** Marca un producto como inactivo (soft delete). */
export const deleteProduct = async (id: string): Promise<void> => {
  const product = await Product.findByIdAndUpdate(
    id,
    { status: 'inactive' },
    { new: true },
  );
  if (!product) {
    throw new AppError('Producto no encontrado', 404);
  }
};
