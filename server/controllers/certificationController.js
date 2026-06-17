import Certification from '../models/Certification.js';
import { demoStore, makeId } from '../config/demoStore.js';
import { isMongoReady } from '../config/db.js';

export const getCertifications = async (_req, res) => {
  if (!isMongoReady()) return res.json(demoStore.certifications);

  const certifications = await Certification.find().sort({ issueDate: -1 });
  res.json(certifications);
};

export const createCertification = async (req, res) => {
  if (!isMongoReady()) {
    const certification = { _id: makeId(), ...req.body };
    demoStore.certifications.unshift(certification);
    return res.status(201).json(certification);
  }

  const certification = await Certification.create(req.body);
  res.status(201).json(certification);
};

export const updateCertification = async (req, res) => {
  if (!isMongoReady()) {
    const index = demoStore.certifications.findIndex((item) => item._id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Certification not found' });
    demoStore.certifications[index] = { ...demoStore.certifications[index], ...req.body };
    return res.json(demoStore.certifications[index]);
  }

  const certification = await Certification.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  if (!certification) return res.status(404).json({ message: 'Certification not found' });
  res.json(certification);
};

export const deleteCertification = async (req, res) => {
  if (!isMongoReady()) {
    const index = demoStore.certifications.findIndex((item) => item._id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Certification not found' });
    demoStore.certifications.splice(index, 1);
    return res.json({ message: 'Certification deleted' });
  }

  const certification = await Certification.findByIdAndDelete(req.params.id);
  if (!certification) return res.status(404).json({ message: 'Certification not found' });
  res.json({ message: 'Certification deleted' });
};
