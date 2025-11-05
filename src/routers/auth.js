import { Router } from 'express';
import {
  loginValidationSchema,
  registerValidationSchema,
} from '../validation/userValidationSchema.js';
import {
  loginUserController,
  logoutUserController,
  refreshUserSessionController,
  registerUserController,
} from '../controllers/auth.js';
import { validateBody } from '../middlewares/validateBody.js';

const authRouter = Router();

authRouter.post(
  '/register',
  validateBody(registerValidationSchema),
  registerUserController,
);

authRouter.post(
  '/login',
  validateBody(loginValidationSchema),
  loginUserController,
);

authRouter.post('/refresh', refreshUserSessionController);

authRouter.post('/logout', logoutUserController);

export default authRouter;
