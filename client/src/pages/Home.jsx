import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import api, { githubApi } from '../services/api';
import { useEffect, useState } from 'react';

export default function Home() {
  const [stats, setStats] = useState({ projects: 0, certifications: 0, visitors: 0 });
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    api.post('/stats/visitors').catch(() => {});
    api.get('/stats').then(({ data }) => setStats(data)).catch(() => {});
    githubApi
      .get(`/users/${import.meta.env.VITE_GITHUB_USERNAME || 'KETHANKRISHNA'}/repos?sort=updated&per_page=4`)
      .then(({ data }) => setRepos(data))
      .catch(() => setRepos([]));
  }, []);

  return (
    <>
      <section className="section overflow-hidden">
        <div className="container-pad grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-emerald">Computer Science Student</p>
            <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-6xl">
              Gadu Kethan Krishna
            </h1>
            <p className="mt-4 text-xl font-bold text-coral">Full Stack Developer | AI & ML Enthusiast</p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              I build responsive web applications, practical backend APIs, and AI-assisted tools with a focus on clean
              engineering, thoughtful interfaces, and measurable outcomes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/resume.pdf" download className="btn-primary">
                <Download size={18} /> Download Resume
              </a>
              <Link to="/projects" className="btn-secondary">
                View Projects <ArrowRight size={18} />
              </Link>
            </div>
            <div className="mt-7 flex gap-4 text-slate-600 dark:text-slate-300">
              <a aria-label="GitHub" href="https://github.com/KETHANKRISHNA" target="_blank" rel="noreferrer">
                <Github />
              </a>
              <a aria-label="LinkedIn" href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                <Linkedin />
              </a>
              <a aria-label="Email" href="mailto:gadukethankrishna@example.com">
                <Mail />
              </a>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <div className="absolute inset-6 rounded-lg bg-coral/20 blur-3xl" />
            <img
              src="/profile.svg"
              alt="Gadu Kethan Krishna profile illustration"
              className="relative mx-auto aspect-square w-full max-w-md rounded-lg object-cover shadow-soft"
            />
          </motion.div>
        </div>
      </section>

      <section className="bg-skyglass/50 py-12 dark:bg-white/5">
        <div className="container-pad grid gap-4 sm:grid-cols-3">
          {[
            ['Projects', stats.projects],
            ['Certifications', stats.certifications],
            ['Visitors', stats.visitors]
          ].map(([label, value]) => (
            <div key={label} className="panel text-center">
              <p className="text-4xl font-black text-emerald">{value}</p>
              <p className="mt-2 text-sm font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-pad">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-coral">GitHub</p>
              <h2 className="mt-2 text-3xl font-black">Recent Repositories</h2>
            </div>
            <a className="btn-secondary hidden sm:inline-flex" href="https://github.com/KETHANKRISHNA" target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {repos.map((repo) => (
              <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" className="panel transition hover:-translate-y-1 hover:shadow-soft">
                <h3 className="font-black">{repo.name}</h3>
                <p className="mt-3 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">
                  {repo.description || 'Repository details from GitHub.'}
                </p>
                <p className="mt-4 text-xs font-bold text-emerald">{repo.language || 'Code'}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
