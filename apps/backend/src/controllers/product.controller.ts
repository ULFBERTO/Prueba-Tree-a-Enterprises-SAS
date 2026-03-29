import { Response, NextFunction } from 'express';
import * as productService from '../services/product.service';
import { AuthRequest } from '../types';

/** GET /api/products */
export const getProducts = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { offset, limit, search, dateFrom, dateTo } = req.query;
    const result = await productService.listProducts({
      offset: Number(offset) || 0,
      limit: Number(limit) || 10,
      search: search as string,
      dateFrom: dateFrom as string,
      dateTo: dateTo as string,
    });
    res.status(200).json({ status: 'success', ...result });
  } catch (error) {
    next(error);
  }
};

/** GET /api/products/:id */
export const getProduct = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const product = await productService.getProductById(req.params.id);
    res.status(200).json({ status: 'success', data: product });
  } catch (error) {
    next(error);
  }
};

/** POST /api/products */
export const createProduct = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { title, description, price, category, images, stock, sku } = req.body;

    if (!title || !description || price === undefined || !category || stock === undefined) {
      res.status(400).json({
        status: 'error',
        message: 'title, description, price, category y stock son obligatorios',
      });
      return;
    }

    if (Number(price) < 0) {
      res.status(400).json({ status: 'error', message: 'El precio debe ser mayor o igual a 0' });
      return;
    }

    const product = await productService.createProduct({
      title, description, price: Number(price), category, images, stock: Number(stock), sku,
    });
    res.status(201).json({ status: 'success', data: product });
  } catch (error) {
    next(error);
  }
};

/** PUT /api/products/:id */
export const updateProduct = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const product = await productService.updateProduct(req.params.id, req.body);
    res.status(200).json({ status: 'success', data: product });
  } catch (error) {
    next(error);
  }
};

/** DELETE /api/products/:id */
export const deleteProduct = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    await productService.deleteProduct(req.params.id);
    res.status(200).json({ status: 'success', message: 'Producto eliminado correctamente' });
  } catch (error) {
    next(error);
  }
};
