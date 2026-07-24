'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const events = [
  {
    era: 'c. 1750 BCE',
    title: 'Babylonian Sky Records',
    body: 'Babylonian astronomers kept systematic tables of lunar motion, predicting eclipses and phases centuries before the telescope — among the earliest evidence of the Moon studied as a scientific subject rather than a myth.',
  },
  {
    era: 'c. 450 BCE',
    title: 'Greek Geometry',
    body: 'Anaxagoras proposed the Moon shines by reflected sunlight, not its own light. A century later, Aristarchus used the geometry of lunar eclipses to estimate the relative sizes and distances of the Sun, Earth, and Moon.',
  },
  {
    era: '1609',
    title: 'Galileo\u2019s Telescope',
    body: 'Galileo Galilei turned a telescope on the Moon and sketched mountains, craters, and shadowed plains — the first observational proof that the Moon was a rugged world, not a smooth, perfect sphere.',
  },
  {
    era: '1959',
    title: 'Luna 2',
    body: "The Soviet Luna 2 probe became the first human-made object to reach another celestial body, impacting the Moon's surface. Luna 3, later that year, returned the first photographs of the far side.",
  },
  {
    era: '1969',
    title: 'Apollo 11',
    body: 'Neil Armstrong and Buzz Aldrin became the first humans to walk on the Moon, returning with 21.5 kg of lunar samples that reshaped every subsequent theory of the Moon\u2019s formation and history.',
  },
  {
    era: '1969\u20131972',
    title: 'The Apollo Program',
    body: 'Six crewed missions landed a total of twelve astronauts, deploying seismometers, laser reflectors, and rovers, and returning 382 kg of rock and soil still studied in laboratories today.',
  },
  {
    era: '1994\u20132009',
    title: 'Clementine & Lunar Prospector',
    body: 'Robotic orbiters mapped the Moon in unprecedented detail and found the first strong evidence of water ice mixed into the permanently shadowed regolith at the poles.',
  },
  {
    era: '2008',
    title: 'Chandrayaan-1',
    body: "India's first lunar mission carried NASA's Moon Mineralogy Mapper, which detected the spectral signature of water molecules across the sunlit surface, not just the polar shadows.",
  },
  {
    era: '2013',
    title: "Chang'e 3",
    body: "China's Chang'e 3 achieved the first soft landing on the Moon since 1976, deploying the Yutu rover to study lunar soil and geology at Mare Imbrium.",
  },
  {
    era: '2019',
    title: "Chang'e 4",
    body: "China's Chang'e 4 achieved the first-ever landing on the lunar far side, relaying signals home through the Queqiao satellite parked beyond the Moon, since the far side never faces Earth directly.",
  },
  {
    era: '2022',
    title: 'Artemis I',
    body: "NASA's uncrewed Artemis I test flight sent the Orion capsule on a multi-week loop around the Moon, validating the Space Launch System and Orion's heat shield ahead of crewed flights.",
  },
  {
    era: '2023',
    title: 'Chandrayaan-3',
    body: "India's Vikram lander touched down near the lunar south pole, making India the first nation to land in that region and the fourth to achieve a soft landing anywhere on the Moon.",
  },
  {
    era: '2024\u2013Present',
    title: 'Artemis Program',
    body: "NASA's Artemis program is building toward returning astronauts to the lunar surface, this time targeting the south pole's ice-bearing shadows, with international and commercial partners flying uncrewed missions ahead of the first crewed landing.",
  },
];

export default function HistorySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="history" className="relative bg-stone-950 px-6 py-28 md:px-16 md:py-40">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16 max-w-2xl md:mx-auto md:text-center"
      >
        <span className="font-mono text-[11px] tracking-[0.3em] text-stone-500 uppercase">
          Survey Chronicle
        </span>
        <h2 className="mt-3 font-serif text-4xl text-stone-50 md:text-5xl">
          A history of watching
        </h2>
        <p className="mt-4 max-w-lg text-sm font-light leading-relaxed text-stone-400 md:mx-auto">
          From tracking eclipses with clay tablets to landing rovers in
          shadowed craters — the record of everyone who has studied the Moon.
        </p>
      </motion.div>

      <div ref={containerRef} className="relative mx-auto max-w-4xl">
        {/* static track */}
        <div className="absolute top-0 bottom-0 left-[7px] w-px bg-stone-800 md:left-1/2 md:-translate-x-1/2" />
        {/* animated fill that grows as you scroll through the section */}
        <motion.div
          style={{ height: lineHeight }}
          className="absolute top-0 left-[7px] w-px bg-gradient-to-b from-amber-100/90 to-amber-100/10 md:left-1/2 md:-translate-x-1/2"
        />

        <div className="flex flex-col gap-14 md:gap-20">
          {events.map((event, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col gap-4 pl-8 md:flex-row md:items-center md:gap-0 md:pl-0 ${
                  isLeft ? '' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`w-full md:w-5/12 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                  <span className="font-mono text-xs tracking-[0.2em] text-amber-100/80 uppercase">
                    {event.era}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl text-stone-50 md:text-3xl">
                    {event.title}
                  </h3>
                  <p
                    className={`mt-3 max-w-xl text-sm font-light leading-relaxed text-stone-400 ${
                      isLeft ? 'md:ml-auto' : ''
                    }`}
                  >
                    {event.body}
                  </p>
                </div>

                <span className="absolute top-1.5 left-0 z-10 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-amber-100/70 bg-stone-950 md:static md:mx-8 md:h-4 md:w-4" />

                <div className="hidden md:block md:w-5/12" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}