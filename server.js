const express = require('express');
require('dotenv').config();
const cors = require('./middleware/cors');
const { testConnection } = require('./config/database');
const Watch = require('./models/Watch');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const initializeDatabase = async () => {
  await testConnection();
  await Watch.createTable();
};

app.use('/api/watches', require('./routes/watches'));

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Сервер работает корректно',
    timestamp: new Date().toISOString()
  });
});

app.all('/{*any}', (req, res, next) => {})

app.use((error, req, res, next) => {
  console.error('Ошибка:', error);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

app.listen(PORT, async () => {
  console.log(`🚀 Сервер запущен на порту ${PORT}`);
  await initializeDatabase();
});

module.exports = app;