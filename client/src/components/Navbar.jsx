import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Skills', '/skills'],
  ['Projects', '/projects'],
  ['Certifications', '/certifications'],
  ['Contact', '/contact']
];

const navClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-semibold transition ${
    isActive ? 'bg-emerald text-white' : 'hover:bg-slate-100 dark:hover:bg-white/10'
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-white/10 dark:bg-ink/85">
      <nav className="container-pad flex h-16 items-center justify-between">
        <NavLink to="/" className="text-base font-black tracking-wide">
          GKK<span className="text-coral">.</span>
        </NavLink>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} className={navClass}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/admin" className={navClass}>
            {isAuthenticated ? 'Dashboard' : 'Admin'}
          </NavLink>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg border border-slate-300 p-2 transition hover:border-emerald dark:border-white/15"
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="rounded-lg border border-slate-300 p-2 lg:hidden dark:border-white/15"
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="container-pad grid gap-2 pb-4 lg:hidden">
          {[...links, [isAuthenticated ? 'Dashboard' : 'Admin', '/admin']].map(([label, to]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className={navClass}>
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
