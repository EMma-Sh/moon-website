'use client';

import { motion } from 'framer-motion';

const facts = [
  {
    index: '01',
    label: 'Diameter',
    value: '3,474 km',
    note: 'Roughly a quarter the width of Earth — large enough to dominate our night sky, small enough to hold almost no atmosphere.',
  },
  {
    index: '02',
    label: 'Orbital Period',
    value: '27.3 days',
    note: 'A sidereal month: the time to complete one full lap around Earth relative to the distant stars.',
  },
  {
    index: '03',
    label: 'Surface Gravity',
    value: '1.62 m/s²',
    note: "About one-sixth of Earth's pull — enough to keep dust grounded, not enough to hold onto air.",
  },
  {
    index: '04',
    label: 'Surface Temperature',
    value: '-173° to 127°C',
    note: 'With no atmosphere to trap heat, lunar days scorch and lunar nights freeze, often within the same 29-day cycle.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function FactsSection() {
  return (
    <section className="relative bg-stone-950 px-6 py-28 md:px-16 md:py-40">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16 max-w-xl"
      >
        <span className="font-mono text-[11px] tracking-[0.3em] text-stone-500 uppercase">
          Survey Notes
        </span>
        <h2 className="mt-3 font-serif text-4xl text-stone-50 md:text-5xl">
          Field measurements
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-stone-800 bg-stone-800 md:grid-cols-2">
        {facts.map((fact, i) => (
          <motion.div
            key={fact.label}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="group bg-stone-950 p-8 transition-colors duration-500 hover:bg-stone-900 md:p-12"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs text-stone-600">{fact.index}</span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-stone-500">
                {fact.label}
              </span>
            </div>
            <div className="mt-6 font-serif text-3xl text-amber-50 md:text-4xl">
              {fact.value}
            </div>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-stone-400">
              {fact.note}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}