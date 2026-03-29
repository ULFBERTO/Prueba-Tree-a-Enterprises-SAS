/** Roles del sistema */
export type UserRole = 'ADMIN' | 'USER';

/** Producto del inventario */
export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: ProductCategory;
  images: string[];
  stock: number;
  status: 'active' | 'inactive';
  sku?: string;
  creationAt: string;
  updatedAt: string;
}

/** Categorías válidas */
export type ProductCategory =
  | 'Electrónicos'
  | 'Ropa'
  | 'Hogar'
  | 'Alimentos'
  | 'Deportes';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Electrónicos',
  'Ropa',
  'Hogar',
  'Alimentos',
  'Deportes',
];

/** Usuario del sistema */
export interface User {
  _id: string;
  email: string;
  name: string;
  role: UserRole;
  active: boolean;
  creationAt: string;
  updatedAt: string;
}

/** Usuario autenticado (guardado en Zustand) */
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

/** Tokens JWT */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

/** Respuesta paginada de la API */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  offset: number;
  limit: number;
}

/** Filtros de productos */
export interface ProductFilters {
  search: string;
  dateFrom: string;
  dateTo: string;
  offset: number;
  limit: number;
}

/** Payload del formulario de producto */
export interface ProductFormData {
  title: string;
  description: string;
  price: number;
  category: ProductCategory;
  images: string; // URL única (luego se convierte a array)
  stock: number;
  sku?: string;
}

/** Payload del formulario de usuario */
export interface UserFormData {
  email: string;
  password?: string;
  name: string;
  role: UserRole;
}
