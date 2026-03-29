import { Request } from 'express';
import { Document, Types } from 'mongoose';

/** Roles disponibles en el sistema */
export type UserRole = 'ADMIN' | 'USER';

/** Payload que se firma dentro del JWT */
export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
}

/** Extiende Request de Express para incluir el usuario autenticado */
export interface AuthRequest extends Request {
  user?: JwtPayload;
}

/** Interfaz del documento Producto en Mongoose */
export interface IProduct extends Document {
  _id: Types.ObjectId;
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  stock: number;
  status: 'active' | 'inactive';
  sku?: string;
  creationAt: Date;
  updatedAt: Date;
}

/** Interfaz del documento Usuario en Mongoose */
export interface IUser extends Document {
  _id: Types.ObjectId;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  active: boolean;
  refreshToken?: string;
  creationAt: Date;
  updatedAt: Date;
}

/** Parámetros de paginación compartidos */
export interface PaginationParams {
  offset: number;
  limit: number;
}

/** Filtros de búsqueda para productos */
export interface ProductFilters extends PaginationParams {
  search?: string;
  dateFrom?: string;
  dateTo?: string;
}

/** Filtros para usuarios */
export interface UserFilters extends PaginationParams {
  active?: boolean;
}

/** Respuesta de lista paginada genérica */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  offset: number;
  limit: number;
}
