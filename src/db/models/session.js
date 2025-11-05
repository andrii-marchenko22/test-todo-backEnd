import { DataTypes } from 'sequelize';
import { sequelize } from '../sequelize.js';

export const Session = sequelize.define('Session', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  accessToken: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  refreshToken: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  refreshTokenValidUntil: {
    type: DataTypes.DATE,
    allowNull: false,
  },
});
