import { User } from '../models/User';
import { UserFilters, PaginatedResponse, IUser } from '../types';
import { AppError } from '../middlewares/error.middleware';

/**
 * Lista usuarios con paginación y filtro por estado activo.
 */
export const listUsers = async (
  filters: UserFilters,
): Promise<PaginatedResponse<IUser>> => {
  const { offset = 0, limit = 10, active } = filters;

  const query: Record<string, unknown> = {};

  if (active !== undefined) {
    query.active = active;
  }

  const [data, total] = await Promise.all([
    User.find(query)
      .sort({ creationAt: -1 })
      .skip(Number(offset))
      .limit(Number(limit)),
    User.countDocuments(query),
  ]);

  return { data, total, offset: Number(offset), limit: Number(limit) };
};

/** Obtiene un usuario por ID. Lanza 404 si no existe. */
export const getUserById = async (id: string): Promise<IUser> => {
  const user = await User.findById(id);
  if (!user) {
    throw new AppError('Usuario no encontrado', 404);
  }
  return user;
};

/** Crea un nuevo usuario. */
export const createUser = async (data: {
  email: string;
  password: string;
  name: string;
  role: 'ADMIN' | 'USER';
}): Promise<IUser> => {
  const exists = await User.findOne({ email: data.email.toLowerCase() });
  if (exists) {
    throw new AppError('El email ya está registrado', 409);
  }
  return User.create(data);
};

/** Actualiza nombre, rol u otros campos del usuario. */
export const updateUser = async (
  id: string,
  data: Partial<Pick<IUser, 'name' | 'role' | 'email'>>,
): Promise<IUser> => {
  const user = await User.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!user) {
    throw new AppError('Usuario no encontrado', 404);
  }
  return user;
};

/** Alterna el estado activo/inactivo de un usuario. */
export const toggleUserActive = async (id: string): Promise<IUser> => {
  const user = await User.findById(id);
  if (!user) {
    throw new AppError('Usuario no encontrado', 404);
  }
  user.active = !user.active;
  await user.save();
  return user;
};
