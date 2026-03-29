import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { JwtPayload, UserRole } from '../types';
import { AppError } from '../middlewares/error.middleware';

/** Genera un access token de corta duración */
const generateAccessToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET as string, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES || '15m',
  } as jwt.SignOptions);
};

/** Genera un refresh token de larga duración */
const generateRefreshToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, process.env.JWT_REFRESH_SECRET as string, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES || '7d',
  } as jwt.SignOptions);
};

/**
 * Registra un nuevo usuario.
 * @throws AppError si el email ya existe
 */
export const registerUser = async (data: {
  email: string;
  password: string;
  name: string;
  role?: UserRole;
}) => {
  const existingUser = await User.findOne({ email: data.email.toLowerCase() });
  if (existingUser) {
    throw new AppError('El email ya está registrado', 409);
  }

  const user = await User.create({
    email: data.email,
    password: data.password,
    name: data.name,
    role: data.role || 'USER',
  });

  return {
    id: user._id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
};

/**
 * Autentica un usuario y devuelve access + refresh tokens.
 * @throws AppError si las credenciales son inválidas o el usuario está inactivo
 */
export const loginUser = async (email: string, password: string) => {
  // Necesitamos incluir password (select:false) y refreshToken explícitamente
  const user = await User.findOne({ email: email.toLowerCase() }).select(
    '+password +refreshToken',
  );

  if (!user) {
    throw new AppError('Credenciales inválidas', 401);
  }

  if (!user.active) {
    throw new AppError('Usuario inactivo. Contacte al administrador', 403);
  }

  const isMatch = await (user as any).comparePassword(password);
  if (!isMatch) {
    throw new AppError('Credenciales inválidas', 401);
  }

  const payload: JwtPayload = {
    userId: user._id.toString(),
    email: user.email,
    role: user.role as UserRole,
  };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  // Persiste el refresh token hasheado en la BD
  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  return {
    accessToken,
    refreshToken,
    user: {
      id: user._id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
  };
};

/**
 * Renueva el access token usando un refresh token válido.
 * @throws AppError si el refresh token es inválido o no existe en BD
 */
export const refreshTokens = async (token: string) => {
  let payload: JwtPayload;

  try {
    payload = jwt.verify(
      token,
      process.env.JWT_REFRESH_SECRET as string,
    ) as JwtPayload;
  } catch {
    throw new AppError('Refresh token inválido o expirado', 401);
  }

  const user = await User.findById(payload.userId).select('+refreshToken');

  if (!user || user.refreshToken !== token) {
    throw new AppError('Refresh token no válido', 401);
  }

  const newPayload: JwtPayload = {
    userId: user._id.toString(),
    email: user.email,
    role: user.role as UserRole,
  };

  const accessToken = generateAccessToken(newPayload);
  const newRefreshToken = generateRefreshToken(newPayload);

  user.refreshToken = newRefreshToken;
  await user.save({ validateBeforeSave: false });

  return { accessToken, refreshToken: newRefreshToken };
};

/**
 * Invalida el refresh token del usuario (logout).
 */
export const logoutUser = async (userId: string): Promise<void> => {
  await User.findByIdAndUpdate(userId, { refreshToken: undefined });
};
