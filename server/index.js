import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize } from './db.js';

// Setup env variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Rute API de Bază
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Garden App API Sniper activ' });
});

// Pornire Server
const startServer = async () => {
  try {
    // Sincronizare DB la nivel de bază (V1)
    await sequelize.sync({ alter: true });
    console.log('Baza de date SQLite sincronizată cu succes.');
    
    app.listen(PORT, () => {
      console.log(`Radar Sniper pornit pe portul ${PORT}`);
    });
  } catch (error) {
    console.error('Eroare la conectarea la baza de date:', error);
  }
};

startServer();
