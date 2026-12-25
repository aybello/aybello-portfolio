# Portfolio architecture

Existing React 19, Vite, TypeScript and Tailwind 4 single-page portfolio. Wouter routes the home page; unknown routes render NotFound. Keep the repository, package dependencies and build scripts intact.

The supplied PR introduces Portfolio.css with a light editorial design, Inter typography, warm off-white surfaces, dark green type and orange accents. Home composes Waterworks, VentureStories, WellnessSection, Recognition and Career. Waterworks is SVG animation with reduced-motion and pause support. The lookbook uses local WebP assets and a native dialog with keyboard and touch navigation. Assets and the Inter font are served from client/public.

The managed foreground development command is pnpm dev on port 3000. pnpm check checks TypeScript. pnpm build outputs the static site in dist/public and the existing optional server bundle in dist. The project is configured with server and database disabled, so published serving uses the static build. Existing automatic publication remains enabled.

GitHub PR #1 was reviewed at b0b7e61565d3c901693e48c8e935bb436188eed1 against canonical baseline 3dd48294d6a01580a23fefc6fb46896290b11e10. Integrate by preserving its commit history, then apply content corrections. Do not force push. GitHub is a legacy mirror, not the canonical Manus repository.
