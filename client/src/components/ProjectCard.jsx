import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProjectCard({ project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="panel overflow-hidden p-0 transition hover:-translate-y-1 hover:shadow-soft"
    >
      <img src={project.image} alt="" loading="lazy" className="h-48 w-full object-cover" />
      <div className="p-5">
        <h3 className="text-xl font-black">{project.title}</h3>
        <p className="mt-3 min-h-20 text-sm leading-6 text-slate-600 dark:text-slate-300">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded-full bg-skyglass px-3 py-1 text-xs font-bold text-ink">
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-5 flex gap-3">
          <a className="btn-secondary py-2" href={project.githubLink} target="_blank" rel="noreferrer">
            <Github size={16} /> Code
          </a>
          <a className="btn-primary py-2" href={project.demoLink} target="_blank" rel="noreferrer">
            <ExternalLink size={16} /> Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
}
