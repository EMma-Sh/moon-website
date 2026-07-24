'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

const teams = [
  {
    index: '01',
    field: 'Polar Ice Mapping',
    body: "NASA's LCROSS and LRO missions, along with India's Chandrayaan-2 orbiter, are building detailed maps of water ice inside permanently shadowed polar craters — resources future crews could one day mine for drinking water, oxygen, and rocket fuel.",
    agencies: 'NASA \u00b7 ISRO',
  },
  {
    index: '02',
    field: 'Lunar Geology & Sample Return',
    body: 'Scientists continue to analyze Apollo-era samples with instruments that did not exist in the 1970s, while newer missions like China\u2019s Chang\u2019e 5 and 6 have returned fresh material from previously unsampled regions, including the far side.',
    agencies: 'NASA \u00b7 CNSA',
  },
  {
    index: '03',
    field: 'Seismology & Interior Structure',
    body: 'Apollo-deployed seismometers recorded moonquakes for years after the astronauts left. Modern missions carry updated seismic instruments to refine models of the Moon\u2019s core, mantle, and the causes of shallow moonquakes near the surface.',
    agencies: 'NASA \u00b7 JAXA',
  },
  {
    index: '04',
    field: 'Human Return \u2014 Artemis',
    body: 'The Artemis program is training astronaut geologists to identify and collect scientifically valuable samples in real time, targeting the lunar south pole where ice-bearing shadows and ancient terrain sit side by side.',
    agencies: 'NASA \u00b7 ESA \u00b7 CSA',
  },
  {
    index: '05',
    field: 'Robotic Landers & Rovers',
    body: 'A growing fleet of commercial and government landers is delivering instruments to the surface on tighter budgets and timelines, testing precision landing, resource extraction, and long-duration survival through the two-week lunar night.',
    agencies: 'NASA CLPS \u00b7 ISRO \u00b7 CNSA',
  },
  {
    index: '06',
    field: 'Radio Astronomy from the Far Side',
    body: 'Researchers are studying the Moon\u2019s far side as a future site for radio telescopes, shielded from Earth\u2019s radio noise entirely — a location that could let astronomers observe the universe\u2019s earliest, faintest signals.',
    agencies: 'NASA \u00b7 ESA',
  },
  {
    index: '07',
    field: 'In-Situ Resource Utilization',
    body: 'Engineers are testing how to extract oxygen from lunar regolith and 3D-print structures from local dust, reducing how much a future base would need to ship from Earth.',
    agencies: 'NASA \u00b7 ESA \u00b7 JAXA',
  },
];

const EASE = [0.16, 1, 0.3, 1] as const;

function LiveDot({ reduceMotion }: { reduceMotion: boolean | null }) {
  return (
    <span className="relative flex h-1.5 w-1.5">
      {!reduceMotion && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-60" />
      )}
      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-300" />
    </span>
  );
}

export default function ScientistsSection() {
  const reduceMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="scientists"
      className="relative overflow-hidden bg-stone-950 px-6 py-28 md:px-16 md:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-52 left-[-8%] h-[520px] w-[520px] rounded-full opacity-[0.12] blur-3xl"
        style={{
          background: 'radial-gradient(circle at 60% 40%, rgba(251,191,36,0.5), transparent 60%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative mb-14 max-w-2xl"
      >
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.3em] text-stone-500 uppercase">
          <LiveDot reduceMotion={reduceMotion} />
          Active Research
        </span>
        <h2 className="mt-3 font-serif text-4xl text-stone-50 md:text-5xl">
          Who is still watching
        </h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="mt-4 h-px w-24 origin-left bg-gradient-to-r from-amber-200/70 to-transparent"
        />
        <p className="mt-4 max-w-lg text-sm font-light leading-relaxed text-stone-400">
          The survey continues. Tap a field to expand the log entry.
        </p>
      </motion.div>

      <div className="relative mx-auto max-w-3xl border-t border-stone-800">
        {teams.map((team, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={team.field} className="border-b border-stone-800">
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
                className="group flex w-full items-center gap-4 py-6 text-left md:gap-6 md:py-7"
              >
                <span
                  className={`w-8 shrink-0 font-mono text-sm transition-colors duration-300 md:w-10 ${
                    isOpen ? 'text-amber-100' : 'text-stone-600'
                  }`}
                >
                  {team.index}
                </span>

                <span
                  className={`flex-1 font-serif text-lg transition-colors duration-300 md:text-2xl ${
                    isOpen ? 'text-stone-50' : 'text-stone-400 group-hover:text-stone-200'
                  }`}
                >
                  {team.field}
                </span>

                <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-600 md:inline-block">
                  {team.agencies}
                </span>

                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className={`relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                    isOpen ? 'border-amber-100/60' : 'border-stone-700'
                  }`}
                >
                  <span
                    className={`absolute h-px w-2.5 transition-colors duration-300 ${
                      isOpen ? 'bg-amber-100' : 'bg-stone-500'
                    }`}
                  />
                  <span
                    className={`absolute h-2.5 w-px transition-colors duration-300 ${
                      isOpen ? 'bg-amber-100' : 'bg-stone-500'
                    }`}
                  />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="flex gap-4 pb-8 pl-8 md:gap-6 md:pl-10">
                      <p className="max-w-xl text-sm font-light leading-relaxed text-stone-400">
                        {team.body}
                      </p>
                    </div>
                    <span className="mb-8 inline-block pl-8 font-mono text-[10px] uppercase tracking-[0.2em] text-amber-100/70 md:hidden md:pl-10">
                      {team.agencies}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}