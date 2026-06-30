# 🌙 Luna — Selenographic Survey

An interactive 3D Moon experience built with Next.js, Three.js, and Framer Motion. Explore a realistic, rotating 3D Moon, scroll through field measurements, and watch the lunar phases transition with smooth scroll-driven animations.

## Features

- **Interactive 3D Moon** — A realistic, textured Moon rendered with Three.js (via React Three Fiber), draggable and zoomable with orbit controls.
- **Animated Hero Section** — Staggered text reveal animations powered by Framer Motion.
- **Scroll-Triggered Facts** — Lunar measurements (diameter, orbital period, gravity, temperature) that animate into view as you scroll.
- **Moon Phase Catalogue** — A scroll-driven gallery of lunar phases with smooth fade and slide transitions.
- **Starfield Background** — A dynamic, twinkling star background built with `@react-three/drei`.

## Tech Stack

- [Next.js](https://nextjs.org/) — React framework (App Router)
- [Three.js](https://threejs.org/) — 3D graphics engine
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) — React renderer for Three.js
- [@react-three/drei](https://github.com/pmndrs/drei) — Useful helpers for React Three Fiber
- [Framer Motion](https://www.framer.com/motion/) — Animation library for React
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first styling
- TypeScript

## Getting Started

Install dependencies:

\`\`\`bash
npm install
\`\`\`

Run the development server:

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser to view the project.

## Project Structure

\`\`\`
moon-experience/
├── app/
│   ├── layout.tsx        # Root layout, fonts, metadata
│   ├── page.tsx          # Main page assembling all sections
│   └── globals.css       # Global styles and theme variables
├── components/
│   ├── MoonScene.tsx     # 3D Moon rendered with Three.js
│   ├── HeroOverlay.tsx   # Animated hero text overlay
│   ├── FactsSection.tsx  # Scroll-reveal lunar facts
│   └── PhasesSection.tsx # Scroll-driven moon phase gallery
└── public/
    └── textures/          # Moon textures and phase images
\`\`\`

## Author

**Emma**
- Email: emmnqb@gmail.com
- GitHub: [@Emma-SH](https://github.com/Emma-SH)

## License

This project is open for personal and educational use.
