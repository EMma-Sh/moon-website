'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const links = [
  { id: 'survey', label: 'Survey' },
  { id: 'about', label: 'About' },
  { id: 'history', label: 'History' },
  { id: 'phases', label: 'Phases' },
  { id: 'scientists', label: 'Scientists' },
];

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('survey');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 z-50 flex w-full items-center justify-between px-6 py-5 font-mono text-[11px] uppercase tracking-[0.2em] transition-all duration-500 md:px-16 ${
        scrolled
          ? 'border-b border-stone-800/80 bg-stone-950/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <button
        onClick={() => handleClick('survey')}
        className="text-stone-200 transition-colors hover:text-amber-100"
      >
        Luna
      </button>

      <ul className="hidden items-center gap-8 md:flex">
        {links.map((link) => (
          <li key={link.id}>
            <button
              onClick={() => handleClick(link.id)}
              className={`relative pb-1 transition-colors ${
                active === link.id ? 'text-amber-100' : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              {link.label}
              {active === link.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-0.5 left-0 h-px w-full bg-amber-100/80"
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
            </button>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-1 md:hidden">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => handleClick(link.id)}
            aria-label={link.label}
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              active === link.id ? 'bg-amber-100' : 'bg-stone-600'
            }`}
          />
        ))}
      </div>
    </motion.nav>
  );
}
