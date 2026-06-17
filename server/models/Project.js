import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  technologies: [{ type: String, required: true, trim: true }],
  githubLink: { type: String, required: true, trim: true },
  demoLink: { type: String, required: true, trim: true },
  image: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Project', projectSchema);
