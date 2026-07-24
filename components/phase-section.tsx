'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { PhaseMoonScene } from '@/components/moon-scene';

// Ordered so the light sweeps in one continuous direction across the
// section: waning (shrinking) through new moon, into waxing (growing).
// angle: 0deg = full moon, 180deg = new moon.
const phases = [
  {
    name: 'Waning Gibbous',
    angle: 40,
    desc: 'Just past full, the illuminated face begins its slow retreat — still bright, still dominant in the night sky.',
  },
  {
    name: 'Last Quarter',
    angle: 90,
    desc: 'Exactly half-lit. The terminator line — the boundary between day and night — cuts straight down the disk.',
  },
  {
    name: 'Waning Crescent',
    angle: 140,
    desc: 'A sliver remains before the Moon disappears into the glare of the sun, marking the end of the cycle.',
  },
  {
    name: 'Waxing Crescent',
    angle: 220,
    desc: 'The first sliver of light returns low on the horizon, beginning a new 29.5-day journey around Earth.',
  },
  {
    name: 'Waxing Gibbous',
    angle: 320,
    desc: 'More than half-lit and growing. Surface seas and highlands become sharply visible along the shadow edge.',
  },
];

function PhaseCard({
  phase,
  index,
  total,
  scrollYProgress,
}: {
  phase: (typeof phases)[number];
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  const start = index / total;
  const end = (index + 1) / total;

  const opacity = useTransform(
    scrollYProgress,
    [start, start + 0.06, end - 0.06, end],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [start, start + 0.06, end - 0.06, end],
    [40, 0, 0, -40]
  );

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-x-0 top-[62%] flex flex-col items-center gap-3 px-6 text-center md:top-auto md:bottom-[12%] md:items-start md:text-left md:px-0"
    >
      <span className="font-mono text-[10px] tracking-[0.3em] text-stone-500 uppercase">
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
      <h3 className="font-serif text-3xl text-stone-50 md:text-4xl">{phase.name}</h3>
      <p className="max-w-md text-sm font-light leading-relaxed text-stone-400">
        {phase.desc}
      </p>
    </motion.div>
  );
}

export default function PhasesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Build breakpoints so the light angle lands on each phase's target
  // angle at the midpoint of that phase's scroll range, and interpolates
  // smoothly between phases the rest of the time.
  const total = phases.length;
  const inputRange = phases.map((_, i) => (i + 0.5) / total);
  const outputRange = phases.map((p) => p.angle);

  const lightAngle = useTransform(scrollYProgress, inputRange, outputRange, {
    clamp: true,
  });

  return (
    <section
      id="phases"
      ref={containerRef}
      className="relative bg-stone-950"
      style={{ height: `${phases.length * 100}vh` }}
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden">
        <span className="absolute top-24 z-10 font-mono text-[11px] tracking-[0.3em] text-stone-500 uppercase md:top-28">
          Phase Catalogue
        </span>

        <div className="pointer-events-none absolute inset-0">
          <PhaseMoonScene angle={lightAngle} />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-stone-950/40 via-transparent to-stone-950" />

        <div className="relative mx-auto h-full w-full max-w-5xl">
          {phases.map((phase, i) => (
            <PhaseCard
              key={phase.name}
              phase={phase}
              index={i}
              total={total}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
