import SectionHeader from '../components/SectionHeader';

export default function About() {
  const items = [
    ['Education', 'B.Tech in Computer Science with a focus on software engineering, data structures, and applied AI.'],
    ['CGPA', 'Current CGPA section prepared for live academic updates.'],
    ['Career Objective', 'To become a strong software engineer who builds scalable products and AI-powered user experiences.'],
    ['Technical Interests', 'Full stack systems, cloud-ready APIs, machine learning, deep learning, and generative AI.']
  ];

  return (
    <section className="section">
      <div className="container-pad">
        <SectionHeader
          eyebrow="About"
          title="A builder with a Computer Science foundation"
          description="I enjoy turning ideas into working systems: designing interfaces, shaping APIs, and learning the models and infrastructure that make intelligent software useful."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {items.map(([title, description]) => (
            <div key={title} className="panel">
              <h2 className="text-xl font-black">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
