import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

export const CriteriiClient = sequelize.define('CriteriiClient', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  clientId: { type: DataTypes.INTEGER, allowNull: false },
  oras: { type: DataTypes.STRING, defaultValue: 'Cluj-Napoca' },
  cartiere: { type: DataTypes.JSON }, // array de cartiere
  strazi: { type: DataTypes.JSON },   // optional
  buget_max: { type: DataTypes.INTEGER, allowNull: false },
  camere_min: { type: DataTypes.INTEGER },
  camere_max: { type: DataTypes.INTEGER },
  suprafata_min: { type: DataTypes.INTEGER },
  etaj_max: { type: DataTypes.INTEGER }
});
