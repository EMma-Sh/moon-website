'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const phases = [
  {
    src: '/textures/phase1.jpg',
    name: 'Waning Gibbous',
    desc: 'Just past full, the illuminated face begins its slow retreat — still bright, still dominant in the night sky.',
  },
  {
    src: '/textures/phase2.jpg',
    name: 'Last Quarter',
    desc: 'Exactly half-lit. The terminator line — the boundary between day and night — cuts straight down the disk.',
  },
  {
    src: '/textures/phase3.jpg',
    name: 'Waning Crescent',
    desc: 'A sliver remains before the Moon disappears into the glare of the sun, marking the end of the cycle.',
  },
  {
    src: '/textures/phase4.jpg',
    name: 'Waxing Gibbous',
    desc: 'More than half-lit and growing. Surface seas and highlands become sharply visible along the shadow edge.',
  },
  {
    src: '/textures/phase5.jpg',
    name: 'Waxing Crescent',
    desc: 'The first sliver of light returns low on the horizon, beginning a new 29.5-day journey around Earth.',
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

  const x = useTransform(
    scrollYProgress,
    [start, start + 0.06, end - 0.06, end],
    [80, 0, 0, -80]
  );

  const xReverse = useTransform(x, (v) => -v);

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 flex w-full max-w-5xl flex-col items-center justify-center gap-10 px-6 md:flex-row md:items-center md:justify-between md:gap-16"
    >
      <motion.div
        style={{ x }}
        className="flex max-w-md flex-col items-start gap-3 text-left"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] text-stone-500 uppercase">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <h3 className="font-serif text-3xl text-stone-50 md:text-4xl">{phase.name}</h3>
        <p className="text-sm font-light leading-relaxed text-stone-400">{phase.desc}</p>
      </motion.div>

      <motion.div
        style={{ x: xReverse }}
        className="relative h-[35vh] w-[35vh] max-w-[60vw] shrink-0 overflow-hidden rounded-full shadow-[0_0_120px_-20px_rgba(255,255,255,0.25)] ring-1 ring-stone-700/50"
      >
        <Image
          src={phase.src}
          alt={phase.name}
          fill
          className="object-cover"
          priority={index === 0}
        />
      </motion.div>
    </motion.div>
  );
}

export default function PhasesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      ref={containerRef}
      className="relative bg-stone-950"
      style={{ height: `${phases.length * 100}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6">
        <span className="absolute top-10 font-mono text-[11px] tracking-[0.3em] text-stone-500 uppercase md:top-14">
          Phase Catalogue
        </span>

        <div className="relative mx-auto h-full w-full max-w-5xl">
          {phases.map((phase, i) => (
            <PhaseCard
              key={phase.src}
              phase={phase}
              index={i}
              total={phases.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}