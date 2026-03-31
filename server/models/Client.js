import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

export const Client = sequelize.define('Client', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nume: { type: DataTypes.STRING, allowNull: false },
  prenume: { type: DataTypes.STRING, allowNull: false },
  prioritate: { type: DataTypes.ENUM('Low', 'Medium', 'High', 'VIP'), defaultValue: 'Medium' },
  note: { type: DataTypes.TEXT }
});
