const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/authController');

router.post('/register',
    [
        body('username').isLength({ min: 3 }).withMessage('username must be atleast 3 characters'),
        body('email').isEmail().withMessage('valid email is required'),
        body('password').isLength({ min: 6 }).withMessage('password min 6 chars')
    ],
    authController.register
);

router.post('/login',
    [
        body('email').isEmail().withMessage('valid email is required'),
        body('password').notEmpty().withMessage('password required')
    ],
    authController.login
);

module.exports = router;