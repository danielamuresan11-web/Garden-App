import { Sequelize } from 'sequelize';

// Inițializare SQLite local pentru viteză (radar intern)
export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './garden_radar.sqlite',
  logging: false // Fără zgomot vizual
});
