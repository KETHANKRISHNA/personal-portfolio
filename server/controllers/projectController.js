import Project from '../models/Project.js';
import { demoStore, makeId } from '../config/demoStore.js';
import { isMongoReady } from '../config/db.js';

export const getProjects = async (req, res) => {
  const { search = '', tech = '' } = req.query;
  const matcher = (project) => {
    const haystack = `${project.title} ${project.description} ${project.technologies.join(' ')}`.toLowerCase();
    const matchesSearch = haystack.includes(search.toLowerCase());
    const matchesTech = !tech || project.technologies.some((item) => item.toLowerCase() === tech.toLowerCase());
    return matchesSearch && matchesTech;
  };

  if (!isMongoReady()) {
    return res.json(demoStore.projects.filter(matcher));
  }

  const query = {};
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { technologies: { $regex: search, $options: 'i' } }
    ];
  }
  if (tech) query.technologies = { $regex: `^${tech}$`, $options: 'i' };

  const projects = await Project.find(query).sort({ createdAt: -1 });
  res.json(projects);
};

export const getProjectById = async (req, res) => {
  const project = isMongoReady()
    ? await Project.findById(req.params.id)
    : demoStore.projects.find((item) => item._id === req.params.id);

  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
};

export const createProject = async (req, res) => {
  if (!isMongoReady()) {
    const project = { _id: makeId(), ...req.body, createdAt: new Date() };
    demoStore.projects.unshift(project);
    return res.status(201).json(project);
  }

  const project = await Project.create(req.body);
  res.status(201).json(project);
};

export const updateProject = async (req, res) => {
  if (!isMongoReady()) {
    const index = demoStore.projects.findIndex((item) => item._id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Project not found' });
    demoStore.projects[index] = { ...demoStore.projects[index], ...req.body };
    return res.json(demoStore.projects[index]);
  }

  const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
};

export const deleteProject = async (req, res) => {
  if (!isMongoReady()) {
    const index = demoStore.projects.findIndex((item) => item._id === req.params.id);
    if (index === -1) return res.status(404).json({ message: 'Project not found' });
    demoStore.projects.splice(index, 1);
    return res.json({ message: 'Project deleted' });
  }

  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json({ message: 'Project deleted' });
};
