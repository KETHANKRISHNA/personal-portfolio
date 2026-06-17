import express from 'express';
import { body } from 'express-validator';
import { createContact, getContacts } from '../controllers/contactController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

router.post(
  '/',
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Name is required'),
    body('email').isEmail().withMessage('A valid email is required'),
    body('subject').trim().isLength({ min: 3 }).withMessage('Subject is required'),
    body('message').trim().isLength({ min: 10 }).withMessage('Message must be at least 10 characters')
  ],
  validate,
  createContact
);
router.get('/', protect, getContacts);

export default router;
