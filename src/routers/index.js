import { Router } from 'express';
import authRouter from './auth.js';
import taskRouter from './task.js';

const router = Router();

router.use('/auth', authRouter);
router.use('/task', taskRouter);

export default router;
