const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const watchController = require('../controllers/watchController');

// Валидация
const userValidation = [
  body('name').notEmpty().withMessage('Имя обязательно'),
  body('email').isEmail().withMessage('Некорректный email'),
  body('password').isLength({ min: 6 }).withMessage('Пароль должен быть не менее 6 символов')
];

const updateValidation = [
  body('name').notEmpty().withMessage('Имя обязательно'),
  body('email').isEmail().withMessage('Некорректный email')
];

// Маршруты
// router.post('/register', userValidation, userController.register);
router.get('/', watchController.getAllWatches);
router.get('/:id', watchController.getWatchById);
// router.put('/:id', updateValidation, userController.updateUser);
// router.delete('/:id', userController.deleteUser);

module.exports = router;