# Ahtesham Khan — Portfolio

Personal portfolio website of **Ahtesham Khan** (Full-stack Web Developer), built with Next.js 15, Tailwind CSS 4, and Framer Motion.

## Features

- Branded 3-second intro preloader with synchronized hero entrance animations
- Dual-layer animated custom cursor with click ripple feedback
- Light & dark theme support with persistent ambient background music player
- Responsive sections: Hero, About & Education, Engineering Capabilities, Tech Stack, Featured Projects (`/project`), Quotes, and Contact Footer
- Centralized configuration in `src/config/index.ts`

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables (`example.env` → `.env`):

```env
NEXT_PUBLIC_PORTFOLIO_URL=http://localhost:3000
```

3. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run Biome linter & formatter check |
| `npm run lint:fix` | Auto-fix Biome lint/format issues |

## License

Licensed under the [MIT License](/LICENSE).
