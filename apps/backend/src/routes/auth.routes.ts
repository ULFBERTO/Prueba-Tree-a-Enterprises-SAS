import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

/** Registro de usuario */
router.post('/register', authController.register);

/** Login — devuelve accessToken + refreshToken */
router.post('/login', authController.login);

/** Renovar access token usando refresh token */
router.post('/refresh', authController.refresh);

/** Logout — invalida el refresh token (requiere autenticación) */
router.post('/logout', authenticate, authController.logout);

export default router;
