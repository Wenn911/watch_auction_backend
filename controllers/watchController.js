const Watch = require('../models/Watch');
const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');

const watchController = {
  getAllWatches: async (req, res) => {
    try {
      const watches = await Watch.findAll();
      res.json(watches);
    } catch (error) {
      console.error('Ошибка получения часов:', error);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // Получение пользователя по ID
  getWatchById: async (req, res) => {
    try {
      const watch = await Watch.findById(req.params.id);
      if (!watch) {
        return res.status(404).json({ error: 'Часы не найден' });
      }
      res.json(watch);
    } catch (error) {
      console.error('Ошибка получения часов:', error);
      res.status(500).json({ error: 'Ошибка сервера' });
    }
  },

  // Обновление пользователя
//   updateUser: async (req, res) => {
//     try {
//       const errors = validationResult(req);
//       if (!errors.isEmpty()) {
//         return res.status(400).json({ errors: errors.array() });
//       }

//       const { name, email } = req.body;
//       const updated = await User.update(req.params.id, { name, email });

//       if (!updated) {
//         return res.status(404).json({ error: 'Пользователь не найден' });
//       }

//       res.json({ message: 'Пользователь успешно обновлен' });
//     } catch (error) {
//       console.error('Ошибка обновления пользователя:', error);
//       res.status(500).json({ error: 'Ошибка сервера' });
//     }
//   },

  // Удаление пользователя
//   deleteUser: async (req, res) => {
//     try {
//       const deleted = await User.delete(req.params.id);
//       if (!deleted) {
//         return res.status(404).json({ error: 'Пользователь не найден' });
//       }
//       res.json({ message: 'Пользователь успешно удален' });
//     } catch (error) {
//       console.error('Ошибка удаления пользователя:', error);
//       res.status(500).json({ error: 'Ошибка сервера' });
//     }
//   }
};

module.exports = watchController;