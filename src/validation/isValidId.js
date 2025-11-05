import createHttpError from 'http-errors';

export const isValidId = (req, res, next) => {
  const { taskId } = req.params;

  if (isNaN(Number(taskId))) {
    throw createHttpError(400, 'TaskId must be a valid number');
  }

  next();
};
