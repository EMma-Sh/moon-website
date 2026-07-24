'use client';

import { motion } from 'framer-motion';

const topics = [
  {
    index: '01',
    title: 'Formation',
    body: "The leading theory — the giant-impact hypothesis — holds that a Mars-sized body, sometimes called Theia, collided with the young Earth roughly 4.5 billion years ago. Debris flung into orbit coalesced within centuries into the Moon, which explains why lunar rock shares so much chemistry with Earth's mantle.",
  },
  {
    index: '02',
    title: 'Structure',
    body: 'Beneath a crust averaging 50 km thick lies a mantle of dense silicate rock, and at the core, a small partially molten iron-rich center roughly 350 km across — far smaller in proportion than the cores of Earth or Mars.',
  },
  {
    index: '03',
    title: 'Surface Features',
    body: 'Dark, smooth maria are ancient basaltic lava flows that flooded impact basins billions of years ago. Lighter highlands are older, densely cratered terrain. Over four billion years of impacts have left the surface layered in regolith.',
  },
  {
    index: '04',
    title: 'Atmosphere',
    body: "The Moon holds only a surface boundary exosphere — atoms so thin they rarely collide with one another. It's far too tenuous to scatter light, carry sound, or retain heat.",
  },
  {
    index: '05',
    title: 'Tides & Locking',
    body: "The Moon's gravity pulls Earth's oceans into tidal bulges, and that same relationship has locked the Moon's rotation to its orbit — one full spin per lap, which is why the same face always points toward us.",
  },
  {
    index: '06',
    title: 'Near Side vs Far Side',
    body: "The far side, only ever photographed by spacecraft since 1959, has a thicker crust and far fewer maria than the near side.",
  },
  {
    index: '07',
    title: 'Eclipses',
    body: 'A solar eclipse happens when the Moon passes between Earth and the Sun; a lunar eclipse happens when Earth passes between the Sun and Moon, often tinting the Moon a deep red.',
  },
  {
    index: '08',
    title: 'Water Ice',
    body: 'Permanently shadowed craters near the lunar poles never receive direct sunlight, and instruments have detected water ice trapped within that cold, permanent dark.',
  },
  {
    index: '09',
    title: 'Libration',
    body: "A slight wobble called libration — caused by its elliptical orbit and tilted axis — lets Earth-based observers see about 59% of its surface over time, not exactly half.",
  },
  {
    index: '10',
    title: 'Future Resources',
    body: 'Lunar regolith is studied as raw material for 3D-printed habitats, while helium-3 embedded in the surface is discussed as a potential fusion fuel.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative bg-stone-950 px-6 py-28 md:px-16 md:py-40">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16 max-w-2xl"
      >
        <span className="font-mono text-[11px] tracking-[0.3em] text-stone-500 uppercase">
          About Luna
        </span>
        <h2 className="mt-3 font-serif text-4xl text-stone-50 md:text-5xl">
          Everything on record
        </h2>
        <p className="mt-4 max-w-lg text-sm font-light leading-relaxed text-stone-400">
          A complete profile of Earth&apos;s only natural satellite — from its
          violent origin to the water hiding in its coldest craters.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic, i) => {
          const isFeature = i === 0;
          return (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/30 p-8 transition-all duration-500 hover:border-amber-100/30 hover:bg-stone-900/60 md:p-10 ${
                isFeature ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <span className="pointer-events-none absolute -top-6 -right-3 select-none font-serif text-[6rem] leading-none text-stone-50/[0.04] md:text-[8rem]">
                {topic.index}
              </span>

              <div className="relative">
                <div className="h-px w-10 bg-amber-100/60 transition-all duration-500 group-hover:w-16" />
                <span className="mt-4 block font-mono text-[10px] uppercase tracking-[0.25em] text-stone-500">
                  {topic.index}
                </span>
                <h3
                  className={`mt-2 font-serif text-stone-50 ${
                    isFeature ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'
                  }`}
                >
                  {topic.title}
                </h3>
                <p
                  className={`mt-4 font-light leading-relaxed text-stone-400 ${
                    isFeature ? 'max-w-lg text-base' : 'text-sm'
                  }`}
                >
                  {topic.body}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}