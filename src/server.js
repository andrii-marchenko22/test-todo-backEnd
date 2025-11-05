import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import pino from 'pino-http';
import router from './routers/index.js';
import { getEnvVar } from './utils/getEnvVar.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { notFoundHandler } from './middlewares/notFoundHandler.js';
import { sequelize, isConnectDB } from './db/sequelize.js';

const PORT = Number(getEnvVar('PORT', '3000'));

export const setupServer = async () => {
  try {
    await isConnectDB();

    await sequelize.sync({ alter: true });

    const app = express();

    app.use(
      express.json({
        type: ['application/json', 'application/vnd.api+json'],
        limit: '100kb',
      }),
    );

    app.use(cors());

    app.use(cookieParser());

    app.use(
      pino({
        transport: {
          target: 'pino-pretty',
        },
      }),
    );

    app.use(router);

    app.use(notFoundHandler);
    app.use(errorHandler);

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};
