'use client';

import { motion } from 'framer-motion';

const values = [
  {
    title: 'Strategic Precision',
    body: 'Each filing, hearing, and argument is engineered as part of a coherent legal architecture.'
  },
  {
    title: 'Decisive Advocacy',
    body: 'Complex disputes are reduced to essential legal leverage, then argued with calibrated force.'
  },
  {
    title: 'Architecting Justice',
    body: 'Tradition is respected, precedent is mastered, and strategy is tuned for contemporary legal realities.'
  }
];

export function ValueSection() {
  return (
    <section className="bg-obsidian py-24">
      <div className="section-shell grid gap-10 md:grid-cols-3">
        {values.map((value, index) => (
          <motion.article
            key={value.title}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: index * 0.12, ease: 'easeOut' }}
            className="border-l border-champagne/35 pl-5"
          >
            <div className="mb-4 h-[1px] w-14 bg-champagne/70" />
            <h2 className="font-serif text-3xl text-marble">{value.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-marble/75">{value.body}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
