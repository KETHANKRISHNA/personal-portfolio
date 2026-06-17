import express from 'express';
import { body } from 'express-validator';
import {
  createProject,
  deleteProject,
  getProjectById,
  getProjects,
  updateProject
} from '../controllers/projectController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();
const projectValidation = [
  body('title').trim().isLength({ min: 2 }).withMessage('Title is required'),
  body('description').trim().isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
  body('technologies').isArray({ min: 1 }).withMessage('At least one technology is required'),
  body('githubLink').isURL().withMessage('A valid GitHub link is required'),
  body('demoLink').isURL().withMessage('A valid demo link is required'),
  body('image').trim().notEmpty().withMessage('Image path is required')
];

router.get('/', getProjects);
router.get('/:id', getProjectById);
router.post('/', protect, projectValidation, validate, createProject);
router.put('/:id', protect, projectValidation, validate, updateProject);
router.delete('/:id', protect, deleteProject);

export default router;
