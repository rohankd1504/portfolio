# Rohan Dagade — Developer Portfolio

[![Live Site](https://img.shields.io/badge/Live_Demo-portfolio--rohankd1504.vercel.app-3B82F6?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-rohankd1504.vercel.app/)

Personal developer portfolio showcasing my full-stack web engineering and applied AI/ML projects, academic background, and verified technical certifications.

## Highlights

- **Interactive 3D Hero:** Built with Three.js and React Three Fiber featuring a custom GLSL-shaded **Neural Lattice** network (default) plus switchable **Poly Core**, **Quantum Knot**, and **Gyro Rings** presets with graceful WebGL fallback and `prefers-reduced-motion` support.
- **Responsive Dark Futuristic UI:** Designed for phones, tablets, laptops, and large desktop displays with Tailwind CSS v4 and Framer Motion transitions.
- **Featured Projects:** Real project cards with screenshots, tech stacks, GitHub links, and live deployments (including expandable Key Features for AI Study Buddy).
- **Verified Credentials:** 4 featured specializations/certifications (with Coursera verification links and NPTEL enrollment details) plus a collapsible archive of 10 additional technical certifications.
- **Accessible & Fast:** Semantic HTML landmarks, keyboard navigation, skip link, lazy-loaded Three.js bundle, and dynamic copyright year.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4
- **Animation & 3D:** Framer Motion, Three.js, React Three Fiber, Drei
- **Icons & Fonts:** Lucide React, Space Grotesk, Inter

## Featured Projects

| Project | Role | Links |
| :--- | :--- | :--- |
| **CareerPath AI** | Full-Stack & AI Developer (Team Project) | [GitHub](https://github.com/rohankd1504/careerpath-ai) · [Live Demo](https://careerpath-ai-1en.pages.dev/) |
| **AI Study Buddy** | Full-Stack & AI Developer | [GitHub](https://github.com/rohankd1504/AI-Study-Buddy) · [Live Demo](https://ai-study-buddy-coral-tau.vercel.app/login) |
| **Iris Multiclass Classification Basics** | ML & Streamlit Developer (Team Project) | [GitHub](https://github.com/rohankd1504/iris-multiclass-classification) · [Live Demo](https://iris-multiclass-classification-9tk759xx8ky5j6u6pbbfgd.streamlit.app/) |
| **Smart Crop Suggestion Platform** | Backend Developer (Team Mini-Project) | Academic mini-project (not publicly deployed) |

## Project Structure

```text
src/
├── assets/          # Profile portrait and project screenshots
├── components/      # Navbar, HeroScene3D, TiltProjectCard, credential cards, Footer
├── data/            # Structured content (portfolio.ts, certifications.ts)
├── hooks/           # Active section tracking, media query, reduced-motion hooks
├── sections/        # Hero, About, Skills, Projects, Education, Contact
└── styles/          # Tailwind v4 theme tokens and global styles
```

## Run Locally

```bash
git clone https://github.com/rohankd1504/portfolio.git
cd portfolio
npm install
npm run dev
```

Build and type-check for production:

```bash
npm run typecheck
npm run build
```

## Contact

- **Email:** rohankd1504@gmail.com
- **GitHub:** [github.com/rohankd1504](https://github.com/rohankd1504)
- **LinkedIn:** [linkedin.com/in/rohan-dagade-956545289](https://www.linkedin.com/in/rohan-dagade-956545289/)
