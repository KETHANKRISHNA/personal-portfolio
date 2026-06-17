import bcrypt from 'bcryptjs';

const now = new Date();
const adminPasswordHash = bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin12345', 10);

export const demoStore = {
  users: [
    {
      _id: 'demo-admin',
      username: process.env.ADMIN_USERNAME || 'admin',
      email: process.env.ADMIN_EMAIL || 'admin@example.com',
      password: adminPasswordHash
    }
  ],
  projects: [
    {
      _id: 'ai-chatbot',
      title: 'AI Chat Bot',
      description: 'A conversational AI assistant with prompt templates, session history, and a clean real-time chat interface.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'Generative AI', 'MongoDB'],
      githubLink: 'https://github.com/KETHANKRISHNA/AI-CHAT-BOT',
      demoLink: 'https://example.com',
      image: '/project-ai.svg',
      createdAt: now
    },
    {
      _id: 'portfolio-platform',
      title: 'Portfolio CMS',
      description: 'A full stack portfolio platform with protected admin management, project filtering, and contact message storage.',
      technologies: ['React.js', 'Tailwind CSS', 'Express.js', 'MongoDB'],
      githubLink: 'https://github.com/KETHANKRISHNA',
      demoLink: 'https://example.com',
      image: '/project-web.svg',
      createdAt: now
    },
    {
      _id: 'ml-insights',
      title: 'ML Insights Dashboard',
      description: 'A dashboard concept for visualizing model metrics, dataset summaries, and experiment outcomes.',
      technologies: ['Python', 'Machine Learning', 'React.js'],
      githubLink: 'https://github.com/KETHANKRISHNA',
      demoLink: 'https://example.com',
      image: '/project-ml.svg',
      createdAt: now
    }
  ],
  certifications: [
    {
      _id: 'ml-foundations',
      title: 'Machine Learning Foundations',
      organization: 'Coursera',
      issueDate: '2025-03-15',
      certificateLink: 'https://example.com',
      image: '/certificate.svg'
    },
    {
      _id: 'full-stack',
      title: 'Full Stack Web Development',
      organization: 'Udemy',
      issueDate: '2025-08-20',
      certificateLink: 'https://example.com',
      image: '/certificate.svg'
    }
  ],
  contacts: [],
  visitors: 842
};

export const makeId = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
