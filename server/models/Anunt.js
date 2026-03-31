import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

export const Anunt = sequelize.define('Anunt', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  url_principal: { type: DataTypes.STRING, unique: true },
  url_secundare: { type: DataTypes.JSON }, // cand apar duplicate, le unim pe acelasi card
  titlu: { type: DataTypes.STRING, allowNull: false },
  pret: { type: DataTypes.INTEGER, allowNull: false },
  moneda: { type: DataTypes.STRING, defaultValue: 'EUR' },
  cartier: { type: DataTypes.STRING },
  strada: { type: DataTypes.STRING },
  suprafata: { type: DataTypes.INTEGER },
  etaj: { type: DataTypes.INTEGER }, // -1 = parter, etc.
  camere: { type: DataTypes.INTEGER },
  proprietar: { type: DataTypes.BOOLEAN, defaultValue: true }, // exclusiv proprietari
  telefon_contact: { type: DataTypes.STRING },
  status_radar: { 
    type: DataTypes.ENUM('Nou', 'De verificat', 'Oportunitate', 'Trimis', 'Respins', 'In negociere'), 
    defaultValue: 'Nou' 
  },
  ai_summary: { type: DataTypes.TEXT },
  deal_score: { type: DataTypes.INTEGER }, // din 100
  pret_estimat_zona: { type: DataTypes.INTEGER },
  publicat_la: { type: DataTypes.DATE }
});
