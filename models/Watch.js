const { pool } = require('../config/database');

class Watch {
  static async createTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS watches (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        price VARCHAR(255) UNIQUE NOT NULL,
        startTime VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;
    
    try {
      await pool.execute(query);
      console.log('✅ Таблица watches создана/проверена');
    } catch (error) {
      console.error('❌ Ошибка создания таблицы:', error);
    }
  }

  static async create(watchData) {
    const { name, price, startTime } = watchData;
    const query = 'INSERT INTO users (name, price, startTime) VALUES (?, ?, ?)';
    
    try {
      const [result] = await pool.execute(query, [name, price, startTime]);
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    const query = 'SELECT id, name, price, created_at FROM watches WHERE id = ?';
    
    try {
      const [rows] = await pool.execute(query, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Получение всех пользователей
  static async findAll() {
    const query = 'SELECT id, name, price, created_at FROM watches';
    
    try {
      const [rows] = await pool.execute(query);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Обновление пользователя
  static async update(id, watchData) {
    const { name, price } = watchData;
    const query = 'UPDATE watches SET name = ?, price = ? WHERE id = ?';
    
    try {
      const [result] = await pool.execute(query, [name, price, id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  // Удаление пользователя
  static async delete(id) {
    const query = 'DELETE FROM watches WHERE id = ?';
    
    try {
      const [result] = await pool.execute(query, [id]);
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Watch;