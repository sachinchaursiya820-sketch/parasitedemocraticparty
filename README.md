# Parasite Democratic Party (PDP) — Political Website

A modern political website for the **Parasite Democratic Party (PDP)**, a fictional Indian political party led by Sachin Chaurasiya with the tagline *People • Justice • Education*.

## About the Site

The site features a dark futuristic design in black, red, and silver, with an ant-inspired mascot (symbolizing collective strength, resilience, and determination). It covers the full party platform including a ₹4,50,000 crore investment manifesto across Education, Healthcare, and Employment.

## Key Technologies

- **TanStack Start** — SSR React framework with file-based routing
- **TanStack Router** — type-safe client-side routing
- **Tailwind CSS v4** — utility-first styling with custom CSS variables
- **React 19** — UI framework
- **Vite** — build tool
- **Netlify** — hosting and deployment

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, missions, manifesto highlights |
| `/about` | Party origin, leader profile, ant mascot symbolism |
| `/manifesto` | Full 5-point manifesto with investment breakdown |
| `/education` | ₹2,00,000 crore Education Mission details |
| `/hospital` | ₹1,00,000 crore Government Hospital Mission |
| `/employment` | ₹1,50,000 crore Employment Mission |
| `/governance` | Governance framework and accountability system |
| `/news` | News & updates with newsletter signup |
| `/join` | Member registration form |
| `/contact` | Contact form and office information |
| `/poster` | Official party poster design |

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts on `http://localhost:3000`.

For Netlify features (edge functions, forms, etc.) use:

```bash
netlify dev
```

This starts a local server on `http://localhost:8888` with full Netlify feature emulation.
