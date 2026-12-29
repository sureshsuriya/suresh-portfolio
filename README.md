# Suresh P — Developer Portfolio

Personal portfolio website for **Suresh P** — Software Developer building across **Java / Spring Boot**, **Python / Django**, **React / TypeScript**, and **Google Gemini AI**.

- **Repository:** https://github.com/sureshsuriya/suresh-portfolio
- **Live Deployment (Vercel):** https://suresh-portfolio-41hl0fnf1-sureshsuriyas-projects.vercel.app

---

## Highlights

- **Interactive Hero Showcase:** Switchable `Profile.ts`, `PayPilot AI` architecture, and `Impact` tabs alongside key milestones (`#79 / 47,935` GSSoC 2026 Global Rank, `111 PRs` merged, `2 Internships`, `7 Projects`).
- **Role-Filtered Projects:** Filter builds across `All`, `AI & Automation`, `Java Full Stack`, `Python & Backend`, and `React & TypeScript` — featuring **PayPilot AI** (PayPal AI Hackathon 2026), **BroCrewz Studio Platform**, **Trillion Trader**, **Campus Event & Hall Booking**, **FormToHome**, **HePTA**, and **JobTrackr**.
- **3-Track Skills & Role Readiness:** Covers Java & Enterprise, Python & Backend, and Frontend, AI & DevOps.
- **Portfolio AI Assistant:** Built-in interactive assistant (`PortfolioAssistant.jsx`) with instant local role/project matching and an optional in-memory Gemini API key mode (`gemini-2.5-flash`).
- **Credentials & Open Source:** Tabbed Certifications / Awards & Workshops view plus GSSoC 2026 contribution feed.
- **Safe Resume Download:** Serves [`public/resume.pdf`](public/resume.pdf) with a pre-flight `HEAD` check before downloading.

---

## Tech Stack

- **Framework:** React 19 (`^19.3.1`) + Vite 8 (`^8.4.6`)
- **Icons:** Lucide React (`^1.96.0`)
- **Linting:** Oxlint (`^1.100.0`)
- **Hosting:** Vercel (auto-deploys from `main`)

---

## Project Structure

```text
suresh-portfolio/
├── public/
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── OpenSource.jsx
│   │   ├── PortfolioAssistant.jsx
│   │   ├── Projects.jsx
│   │   ├── ResumeButton.jsx
│   │   ├── Reveal.jsx
│   │   └── Skills.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── data.js
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── .oxlintrc.json
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Run linter
npm run lint

# Build production bundle (dist/)
npm run build

# Preview production build locally
npm run preview
```

---

## Contact

- **Email:** sureshsurey4@gmail.com
- **GitHub:** https://github.com/sureshsuriya
- **LinkedIn:** https://linkedin.com/in/suresh-p-822b43230
