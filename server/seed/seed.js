import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB, isMongoReady } from '../config/db.js';
import Certification from '../models/Certification.js';
import Project from '../models/Project.js';
import User from '../models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '..', '..', '.env') });
dotenv.config();

const projects = [
  {
    title: 'AI Chat Bot',
    description: 'A conversational AI assistant with prompt templates, session history, and a clean real-time chat interface.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'Generative AI', 'MongoDB'],
    githubLink: 'https://github.com/KETHANKRISHNA/AI-CHAT-BOT',
    demoLink: 'https://example.com',
    image: '/project-ai.svg'
  },
  {
    title: 'Portfolio CMS',
    description: 'A full stack portfolio platform with protected admin management, project filtering, and contact message storage.',
    technologies: ['React.js', 'Tailwind CSS', 'Express.js', 'MongoDB'],
    githubLink: 'https://github.com/KETHANKRISHNA',
    demoLink: 'https://example.com',
    image: '/project-web.svg'
  }
];

const certifications = [
  {
    title: 'Machine Learning Foundations',
    organization: 'Coursera',
    issueDate: '2025-03-15',
    certificateLink: 'https://example.com',
    image: '/certificate.svg'
  },
  {
    title: 'Full Stack Web Development',
    organization: 'Udemy',
    issueDate: '2025-08-20',
    certificateLink: 'https://example.com',
    image: '/certificate.svg'
  }
];

const seed = async () => {
  await connectDB();

  if (!isMongoReady()) {
    console.log('MONGO_URI is not configured. Seed skipped because demo data is already available in memory.');
    process.exit(0);
  }

  await Promise.all([User.deleteMany({}), Project.deleteMany({}), Certification.deleteMany({})]);

  await User.create({
    username: process.env.ADMIN_USERNAME || 'admin',
    email: process.env.ADMIN_EMAIL || 'admin@example.com',
    password: await bcrypt.hash(process.env.ADMIN_PASSWORD || 'admin12345', 10)
  });
  await Project.insertMany(projects);
  await Certification.insertMany(certifications);

  console.log('Seed data created successfully');
  process.exit(0);
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
