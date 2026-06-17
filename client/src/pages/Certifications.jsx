import { ExternalLink } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import SkeletonCard from '../components/SkeletonCard';
import { useFetch } from '../hooks/useFetch';
import api from '../services/api';

export default function Certifications() {
  const { data: certifications, loading } = useFetch(() => api.get('/certifications'), []);

  return (
    <section className="section">
      <div className="container-pad">
        <SectionHeader
          eyebrow="Certifications"
          title="Verified learning"
          description="A curated view of certifications and credentials across software development and AI."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, index) => <SkeletonCard key={index} />)
            : certifications.map((certification) => (
                <article key={certification._id} className="panel overflow-hidden p-0 transition hover:-translate-y-1 hover:shadow-soft">
                  <img src={certification.image} alt="" loading="lazy" className="h-48 w-full object-cover" />
                  <div className="p-5">
                    <h2 className="text-xl font-black">{certification.title}</h2>
                    <p className="mt-2 font-semibold text-emerald">{certification.organization}</p>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      {new Date(certification.issueDate).toLocaleDateString()}
                    </p>
                    <a className="btn-secondary mt-5 py-2" href={certification.certificateLink} target="_blank" rel="noreferrer">
                      <ExternalLink size={16} /> Verify
                    </a>
                  </div>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}
