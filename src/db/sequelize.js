import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: false,
});

export const isConnectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('successfully.');
  } catch (error) {
    console.error(error);
  }
};
