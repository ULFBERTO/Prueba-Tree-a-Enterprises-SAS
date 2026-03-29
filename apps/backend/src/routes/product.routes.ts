import { Router } from 'express';
import * as productController from '../controllers/product.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticate);

/** GET /api/products — cualquier usuario autenticado */
router.get('/', productController.getProducts);

/** GET /api/products/:id — cualquier usuario autenticado */
router.get('/:id', productController.getProduct);

/** POST /api/products — solo ADMIN */
router.post('/', requireRole('ADMIN'), productController.createProduct);

/** PUT /api/products/:id — solo ADMIN */
router.put('/:id', requireRole('ADMIN'), productController.updateProduct);

/** DELETE /api/products/:id — solo ADMIN */
router.delete('/:id', requireRole('ADMIN'), productController.deleteProduct);

export default router;
