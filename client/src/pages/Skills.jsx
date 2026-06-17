import SectionHeader from '../components/SectionHeader';

const groups = [
  ['Programming', [['Java', 86], ['Python', 84], ['JavaScript', 88]]],
  ['Web Development', [['React.js', 88], ['Node.js', 82], ['Express.js', 80]]],
  ['Database', [['MySQL', 78], ['MongoDB', 82]]],
  ['Tools', [['Git', 86], ['GitHub', 88], ['Docker', 70]]],
  ['AI/ML', [['Machine Learning', 78], ['Deep Learning', 72], ['Generative AI', 80]]]
];

export default function Skills() {
  return (
    <section className="section">
      <div className="container-pad">
        <SectionHeader
          eyebrow="Skills"
          title="Technical toolkit"
          description="A practical mix of programming, web engineering, databases, tooling, and AI/ML concepts."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {groups.map(([group, skills]) => (
            <article key={group} className="panel transition hover:-translate-y-1 hover:shadow-soft">
              <h2 className="mb-5 text-xl font-black">{group}</h2>
              <div className="grid gap-4">
                {skills.map(([skill, value]) => (
                  <div key={skill}>
                    <div className="mb-2 flex justify-between text-sm font-bold">
                      <span>{skill}</span>
                      <span className="text-emerald">{value}%</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                      <div className="h-full rounded-full bg-coral" style={{ width: `${value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
