import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import SectionHeader from '../components/SectionHeader';
import SkeletonCard from '../components/SkeletonCard';
import { useFetch } from '../hooks/useFetch';
import api from '../services/api';

export default function Projects() {
  const [search, setSearch] = useState('');
  const [tech, setTech] = useState('');
  const { data: projects, loading } = useFetch(() => api.get('/projects'), []);

  const technologies = useMemo(
    () => [...new Set(projects.flatMap((project) => project.technologies || []))].sort(),
    [projects]
  );
  const filtered = projects.filter((project) => {
    const haystack = `${project.title} ${project.description} ${project.technologies.join(' ')}`.toLowerCase();
    return haystack.includes(search.toLowerCase()) && (!tech || project.technologies.includes(tech));
  });

  return (
    <section className="section">
      <div className="container-pad">
        <SectionHeader
          eyebrow="Projects"
          title="Selected engineering work"
          description="Search projects by title, description, or technology and filter by the stack used."
        />
        <div className="mb-8 grid gap-3 md:grid-cols-[1fr_260px]">
          <label className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              className="input pl-11"
              placeholder="Search projects"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <select className="input" value={tech} onChange={(event) => setTech(event.target.value)}>
            <option value="">All technologies</option>
            {technologies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
            : filtered.map((project) => <ProjectCard key={project._id} project={project} />)}
        </div>
      </div>
    </section>
  );
}
