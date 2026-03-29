import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/auth.service';
import { AuthRequest } from '../types';

/** POST /api/auth/register */
export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { email, password, name, role } = req.body;

    // Validación básica
    if (!email || !password || !name) {
      res.status(400).json({ status: 'error', message: 'email, password y name son obligatorios' });
      return;
    }

    const user = await authService.registerUser({ email, password, name, role });
    res.status(201).json({ status: 'success', data: user });
  } catch (error) {
    next(error);
  }
};

/** POST /api/auth/login */
export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ status: 'error', message: 'email y password son obligatorios' });
      return;
    }

    const result = await authService.loginUser(email, password);
    res.status(200).json({ status: 'success', data: result });
  } catch (error) {
    next(error);
  }
};

/** POST /api/auth/refresh */
export const refresh = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      res.status(400).json({ status: 'error', message: 'refreshToken es requerido' });
      return;
    }

    const tokens = await authService.refreshTokens(refreshToken);
    res.status(200).json({ status: 'success', data: tokens });
  } catch (error) {
    next(error);
  }
};

/** POST /api/auth/logout */
export const logout = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (req.user?.userId) {
      await authService.logoutUser(req.user.userId);
    }
    res.status(200).json({ status: 'success', message: 'Sesión cerrada correctamente' });
  } catch (error) {
    next(error);
  }
};
