import { Router } from 'express';
import authenticate from '../middlewares/authenticate.js';
import {
  createTaskController,
  deleteTaskController,
  getTaskByIdController,
  getTasksAllController,
  patchTaskController,
} from '../controllers/task.js';

import { isValidId } from '../validation/isValidId.js';
import { validateBody } from '../middlewares/validateBody.js';
import {
  taskValidationSchemaCreate,
  taskValidationSchemaUpdate,
} from '../validation/tascsValidationSchema.js';

const taskRouter = Router();

taskRouter.use(authenticate);

taskRouter.get('/', getTasksAllController);

taskRouter.get('/:taskId', isValidId, getTaskByIdController);

taskRouter.post(
  '/',
  validateBody(taskValidationSchemaCreate),
  createTaskController,
);

taskRouter.patch(
  '/:taskId',
  isValidId,
  validateBody(taskValidationSchemaUpdate),
  patchTaskController,
);

taskRouter.delete('/:taskId', isValidId, deleteTaskController);

export default taskRouter;
