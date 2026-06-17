import express from 'express';
import { body } from 'express-validator';
import {
  createCertification,
  deleteCertification,
  getCertifications,
  updateCertification
} from '../controllers/certificationController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();
const certificationValidation = [
  body('title').trim().isLength({ min: 2 }).withMessage('Certificate name is required'),
  body('organization').trim().isLength({ min: 2 }).withMessage('Organization is required'),
  body('issueDate').isISO8601().withMessage('Issue date must be a valid date'),
  body('certificateLink').isURL().withMessage('A valid verification link is required'),
  body('image').trim().notEmpty().withMessage('Image path is required')
];

router.get('/', getCertifications);
router.post('/', protect, certificationValidation, validate, createCertification);
router.put('/:id', protect, certificationValidation, validate, updateCertification);
router.delete('/:id', protect, deleteCertification);

export default router;
