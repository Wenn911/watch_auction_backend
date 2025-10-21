const mysql = require('mysql2/promise');
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const os = require('os');

const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  ssl: {
        ca: fs.readFileSync(path.join(os.homedir(), '.cloud-certs', 'root.crt'), 'utf-8'),
        rejectUnauthorized: true
    }
};

const pool = mysql.createPool(dbConfig);

const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    
    console.log('✅ Успешное подключение к базе данных Timeweb');
    connection.release();
  } catch (error) {
    console.error('❌ Ошибка подключения к базе данных:', error);
  }
};

module.exports = { pool, testConnection };