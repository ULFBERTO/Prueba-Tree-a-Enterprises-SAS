import { Response, NextFunction } from 'express';
import * as userService from '../services/user.service';
import { AuthRequest } from '../types';

/** GET /api/users */
export const getUsers = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { offset, limit, active } = req.query;
    const result = await userService.listUsers({
      offset: Number(offset) || 0,
      limit: Number(limit) || 10,
      active: active !== undefined ? active === 'true' : undefined,
    });
    res.status(200).json({ status: 'success', ...result });
  } catch (error) {
    next(error);
  }
};

/** GET /api/users/:id */
export const getUser = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.status(200).json({ status: 'success', data: user });
  } catch (error) {
    next(error);
  }
};

/** POST /api/users */
export const createUser = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { email, password, name, role } = req.body;
    if (!email || !password || !name || !role) {
      res.status(400).json({ status: 'error', message: 'email, password, name y role son obligatorios' });
      return;
    }
    const user = await userService.createUser({ email, password, name, role });
    res.status(201).json({ status: 'success', data: user });
  } catch (error) {
    next(error);
  }
};

/** PUT /api/users/:id */
export const updateUser = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { name, role, email } = req.body;
    const user = await userService.updateUser(req.params.id, { name, role, email });
    res.status(200).json({ status: 'success', data: user });
  } catch (error) {
    next(error);
  }
};

/** PATCH /api/users/:id/toggle-active */
export const toggleActive = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const user = await userService.toggleUserActive(req.params.id);
    res.status(200).json({ status: 'success', data: user });
  } catch (error) {
    next(error);
  }
};
