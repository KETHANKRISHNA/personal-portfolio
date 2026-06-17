import Contact from '../models/Contact.js';
import Project from '../models/Project.js';
import Certification from '../models/Certification.js';
import { demoStore } from '../config/demoStore.js';
import { isMongoReady } from '../config/db.js';

export const getStats = async (_req, res) => {
  if (!isMongoReady()) {
    return res.json({
      projects: demoStore.projects.length,
      certifications: demoStore.certifications.length,
      messages: demoStore.contacts.length,
      visitors: demoStore.visitors
    });
  }

  const [projects, certifications, messages] = await Promise.all([
    Project.countDocuments(),
    Certification.countDocuments(),
    Contact.countDocuments()
  ]);

  res.json({ projects, certifications, messages, visitors: demoStore.visitors });
};

export const trackVisitor = (_req, res) => {
  demoStore.visitors += 1;
  res.json({ visitors: demoStore.visitors });
};
