import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-pad text-center">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-coral">404</p>
        <h1 className="mt-3 text-4xl font-black">Page not found</h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-slate-300">
          The page you opened does not exist in this portfolio.
        </p>
        <Link to="/" className="btn-primary mt-8">
          Back Home
        </Link>
      </div>
    </section>
  );
}
