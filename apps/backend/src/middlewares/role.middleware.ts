import { Response, NextFunction } from 'express';
import { AuthRequest, UserRole } from '../types';
import { AppError } from './error.middleware';

/**
 * Middleware de autorización por roles.
 * Uso: router.post('/', authenticate, requireRole('ADMIN'), controller)
 */
export const requireRole = (...roles: UserRole[]) => {
  return (req: AuthRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new AppError('No autenticado', 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new AppError(
          `Acceso denegado: se requiere rol ${roles.join(' o ')}`,
          403,
        ),
      );
    }

    next();
  };
};
