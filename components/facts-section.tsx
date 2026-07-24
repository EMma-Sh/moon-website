'use client';
import { motion } from 'framer-motion';
interface Fact {
  index: string;
  label: string;
  value: string;
  unit?: string;
  body: string;
  meterType?: 'fill' | 'range';
  fillPercent?: number;
  rangeLow?: number;
  rangeHigh?: number;
}
const facts: Fact[] = [
  {
    index: '01',
    label: 'Diameter',
    value: '3,474',
    unit: 'km',
    body: 'Roughly a quarter the width of Earth — large enough to dominate our night sky, small enough to hold almost no atmosphere.',
    meterType: 'fill',
    fillPercent: 27,
  },
  {
    index: '02',
    label: 'Orbital Period',
    value: '27.3',
    unit: 'days',
    body: 'A sidereal month: the time to complete one full lap around Earth relative to the distant stars.',
    meterType: 'fill',
    fillPercent: 91,
  },
  {
    index: '03',
    label: 'Surface Gravity',
    value: '1.62',
    unit: 'm/s\u00b2',
    body: "About one-sixth of Earth's pull — enough to keep dust grounded, not enough to hold onto air.",
    meterType: 'fill',
    fillPercent: 17,
  },
  {
    index: '04',
    label: 'Surface Temperature',
    value: '\u2212173 to 127',
    unit: '\u00b0C',
    body: 'With no atmosphere to trap heat, lunar days scorch and lunar nights freeze, often within the same 29-day cycle.',
    meterType: 'range',
    rangeLow: 8,
    rangeHigh: 93,
  },
];
const EASE = [0.16, 1, 0.3, 1] as const;
function Meter({ fact }: { fact: Fact }) {
  if (fact.meterType === 'range') {
    return (
      <div className="relative mt-6 h-1.5 w-full rounded-full bg-gradient-to-r from-sky-400/60 via-stone-700 to-orange-400/60">
        <motion.span
          initial={{ left: '50%', opacity: 0 }}
          whileInView={{ left: `${fact.rangeLow}%`, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-stone-950 bg-sky-300"
        />
        <motion.span
          initial={{ left: '50%', opacity: 0 }}
          whileInView={{ left: `${fact.rangeHigh}%`, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-stone-950 bg-orange-300"
        />
      </div>
    );
  }
  return (
    <div className="relative mt-6 h-1.5 w-full overflow-hidden rounded-full bg-stone-800">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${fact.fillPercent}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: EASE }}
        className="h-full rounded-full bg-gradient-to-r from-amber-200 to-amber-100/50"
      />
    </div>
  );
}
export default function FactsSection() {
  return (
    <section className="relative bg-stone-950 px-6 py-28 md:px-16 md:py-40">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mb-16 max-w-2xl"
      >
        <span className="font-mono text-[11px] tracking-[0.3em] text-stone-500 uppercase">
          Survey Notes
        </span>
        <h2 className="mt-3 font-serif text-4xl text-stone-50 md:text-5xl">
          Field measurements
        </h2>
        <p className="mt-4 max-w-lg text-sm font-light leading-relaxed text-stone-400">
          Four readings from the instrument log — the numbers that define the
          Moon&apos;s size, orbit, gravity, and climate.
        </p>
      </motion.div>
      <div className="grid grid-cols-1 divide-y divide-stone-800 border-y border-stone-800 md:grid-cols-4 md:divide-x md:divide-y-0">
      {facts.map((fact, i) => (
          <motion.div
            key={fact.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
            className="px-2 py-10 md:px-8"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs text-stone-600">{fact.index}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500">
                {fact.label}
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-serif text-4xl text-stone-50 md:text-[2.75rem]">
                {fact.value}
              </span>
              {fact.unit && (
                <span className="font-serif text-lg text-stone-500">{fact.unit}</span>
              )}
            </div>
            <Meter fact={fact} />
            <p className="mt-5 text-sm font-light leading-relaxed text-stone-400">
              {fact.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}