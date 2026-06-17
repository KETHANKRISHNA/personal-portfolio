import mongoose from 'mongoose';

const certificationSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  organization: { type: String, required: true, trim: true },
  issueDate: { type: Date, required: true },
  certificateLink: { type: String, required: true, trim: true },
  image: { type: String, required: true, trim: true }
});

export default mongoose.model('Certification', certificationSchema);
