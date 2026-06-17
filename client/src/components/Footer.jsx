import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 dark:border-white/10">
      <div className="container-pad flex flex-col gap-4 text-sm text-slate-600 dark:text-slate-300 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Gadu Kethan Krishna. Built with React, Express, and MongoDB.</p>
        <div className="flex gap-3">
          <a aria-label="GitHub" href="https://github.com/KETHANKRISHNA" target="_blank" rel="noreferrer">
            <Github size={20} />
          </a>
          <a aria-label="LinkedIn" href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            <Linkedin size={20} />
          </a>
          <a aria-label="Email" href="mailto:gadukethankrishna@example.com">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
