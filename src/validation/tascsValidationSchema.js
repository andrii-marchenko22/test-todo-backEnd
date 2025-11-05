import Joi from 'joi';

export const taskValidationSchemaCreate = Joi.object({
  title: Joi.string().trim().min(3).max(100).required().messages({
    'string.base': 'Title must be a string',
    'string.min': 'Title must be at least 3 characters long',
    'string.max': 'Title can be maximum 100 characters long',
    'any.required': 'Title is required',
  }),
  description: Joi.string().trim().max(500).allow('').messages({
    'string.base': 'Description must be a string',
    'string.max': 'Description can be maximum 500 characters long',
  }),
  status: Joi.string()
    .valid('todo', 'in progress', 'done')
    .default('todo')
    .messages({
      'string.base': 'Status must be a string',
      'any.only': 'Status must be one of [todo, in progress, done]',
    }),
});

export const taskValidationSchemaUpdate = Joi.object({
  title: Joi.string().trim().min(3).max(100).messages({
    'string.base': 'Title must be a string',
    'string.min': 'Title must be at least 3 characters long',
    'string.max': 'Title can be maximum 100 characters long',
  }),
  description: Joi.string().trim().max(500).allow('').messages({
    'string.base': 'Description must be a string',
    'string.max': 'Description can be maximum 500 characters long',
  }),
  status: Joi.string().valid('todo', 'in progress', 'done').messages({
    'string.base': 'Status must be a string',
    'any.only': 'Status must be one of [todo, in progress, done]',
  }),
});
