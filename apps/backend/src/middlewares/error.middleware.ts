import { Request, Response, NextFunction } from 'express';

/** Estructura estándar de errores de la aplicación */
export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

/** Middleware centralizado de manejo de errores */
export const errorHandler = (
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  // Error operacional conocido
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
    });
    return;
  }

  // Error de validación de Mongoose
  if (err.name === 'ValidationError') {
    res.status(400).json({
      status: 'error',
      message: err.message,
    });
    return;
  }

  // Error de duplicado en MongoDB (código 11000)
  if ((err as NodeJS.ErrnoException).code === '11000') {
    res.status(409).json({
      status: 'error',
      message: 'El recurso ya existe (campo duplicado)',
    });
    return;
  }

  // Error de JWT inválido
  if (err.name === 'JsonWebTokenError') {
    res.status(401).json({
      status: 'error',
      message: 'Token inválido',
    });
    return;
  }

  // Error de JWT expirado
  if (err.name === 'TokenExpiredError') {
    res.status(401).json({
      status: 'error',
      message: 'Token expirado',
    });
    return;
  }

  // Error genérico no controlado
  console.error('ERROR NO CONTROLADO:', err);
  res.status(500).json({
    status: 'error',
    message: 'Error interno del servidor',
  });
};
