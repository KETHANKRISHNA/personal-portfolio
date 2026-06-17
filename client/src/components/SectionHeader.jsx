import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="mx-auto mb-10 max-w-3xl text-center"
    >
      <p className="mb-3 text-sm font-black uppercase tracking-[0.18em] text-coral">{eyebrow}</p>
      <h1 className="text-3xl font-black sm:text-4xl">{title}</h1>
      {description && <p className="mt-4 text-slate-600 dark:text-slate-300">{description}</p>}
    </motion.div>
  );
}
