import createHttpError from 'http-errors';
import {
  createTask,
  deleteTask,
  getAllTask,
  getTaskById,
  updateTask,
} from '../services/task.js';

export const getTasksAllController = async (req, res) => {
  const { status } = req.query;
  const tasks = await getAllTask({ userId: req.user.id, status });

  res.status(200).json({
    status: 200,
    message: 'Successfully found tasks!',
    data: tasks,
  });
};

export const getTaskByIdController = async (req, res) => {
  const { taskId } = req.params;
  const task = await getTaskById(taskId, req.user.id);

  if (!task) {
    throw createHttpError(404, 'Task not found');
  }

  res.status(200).json({
    status: 200,
    message: `Successfully found task with id ${taskId}!`,
    data: task,
  });
};

export const createTaskController = async (req, res) => {
  const payload = req.body;
  const task = await createTask(payload, req.user.id);

  res.status(201).json({
    status: 201,
    message: 'Successfully created the task!',
    data: task,
  });
};

export const patchTaskController = async (req, res) => {
  const { taskId } = req.params;
  const payload = req.body;
  const updatedTask = await updateTask(taskId, payload, req.user.id);

  if (!updatedTask) {
    throw createHttpError(404, 'Task not found');
  }

  res.status(200).json({
    status: 200,
    message: 'Successfully updated task!',
    data: updatedTask,
  });
};

export const deleteTaskController = async (req, res) => {
  const { taskId } = req.params;
  const deletedCount = await deleteTask(taskId, req.user.id);

  if (!deletedCount) {
    throw createHttpError(404, 'Task not found');
  }

  res.status(204).send();
};
