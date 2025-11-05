import { Task } from '../db/models/task.js';

export const getAllTask = async ({
  userId,
  status,
  sortBy = 'createdAt',
  sortOrder = 'ASC',
}) => {
  const where = { userId };
  if (status) where.status = status;

  const tasks = await Task.findAll({
    where,
    order: [[sortBy, sortOrder.toUpperCase()]],
  });

  return tasks;
};

export const getTaskById = async (tascId, userId) => {
  const task = await Task.findOne({ where: { id: tascId, userId } });
  return task;
};

export const createTask = async (payload, userId) => {
  const task = await Task.create({ ...payload, userId });
  return task;
};

export const updateTask = async (tascId, payload, userId) => {
  const [updatedCount, [updatedTask]] = await Task.update(payload, {
    where: { id: tascId, userId },
    returning: true,
  });

  return updatedCount ? updatedTask : null;
};

export const deleteTask = async (tascId, userId) => {
  const deletedCount = await Task.destroy({ where: { id: tascId, userId } });
  return deletedCount;
};
