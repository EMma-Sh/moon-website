import MoonScene from '@/components/moon-scene';
import HeroOverlay from '@/components/hero-overlay';
import SiteNav from '@/components/site-nav';
import FactsSection from '@/components/facts-section';
import AboutSection from '@/components/about-section';
import HistorySection from '@/components/history-section';
import PhasesSection from '@/components/phase-section';
import ScientistsSection from '@/components/scientists-section';

export default function Home() {
  return (
    <main className="relative">
      <SiteNav />

      <div
        id="survey"
        className="relative w-full overflow-hidden bg-stone-950"
        style={{ height: '70dvh' }}
      >
        <MoonScene />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-stone-950/30 via-transparent to-stone-950" />
        <HeroOverlay />
      </div>

      <FactsSection />
      <AboutSection />
      <HistorySection />
      <PhasesSection />
      <ScientistsSection />

      <footer className="border-t border-stone-900 bg-stone-950 px-6 py-16 md:px-16">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <h4 className="font-serif text-2xl text-stone-50">Luna</h4>
            <p className="mt-3 text-sm font-light leading-relaxed text-stone-400">
              An interactive selenographic survey — built to explore the
              Moon&apos;s surface, scale, history, and phases through motion.
            </p>
          </div>

          <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-[0.2em] text-stone-500">
            <span className="text-stone-300">Built with</span>
            <span>Next.js</span>
            <span>Three.js / React Three Fiber</span>
            <span>Framer Motion</span>
          </div>

          <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-[0.2em] text-stone-500">
            <span className="text-stone-300">Survey Data</span>
            <span>NASA Lunar Reconnaissance Orbiter</span>
            <span>USGS Astrogeology Science Center</span>
          </div>
        </div>

        <p className="mt-12 border-t border-stone-900 pt-6 font-mono text-[10px] tracking-[0.2em] text-stone-600 uppercase">
          End of survey log — Field study no. 01
        </p>
      </footer>
    </main>
  );
}
