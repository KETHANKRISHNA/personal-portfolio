import express from 'express';
import { body } from 'express-validator';
import { login } from '../controllers/authController.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

router.post(
  '/login',
  [
    body('username').trim().notEmpty().withMessage('Username or email is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  validate,
  login
);

export default router;
