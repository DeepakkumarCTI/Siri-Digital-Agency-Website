# SIRI Digital Marketing Agency Website

A complete responsive React + Vite + Tailwind CSS website for SIRI Digital Marketing Agency, Coimbatore.

## Tech stack
- React + Vite
- Tailwind CSS v4 (utility classes; no traditional component CSS)
- React Router
- Framer Motion
- Lucide React icons
- React Helmet Async for page metadata

## Pages
- Home
- About Us
- Catalog
- Contact
- Custom 404 page

## Project structure

```text
siri-digital-agency/
├── public/
│   └── siri-agency-poster.webp
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── PageHero.jsx
│   │   │   ├── SectionHeading.jsx
│   │   │   ├── ServiceCard.jsx
│   │   │   └── WhatsAppWidget.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── Layout.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ScrollToTop.jsx
│   │   └── sections/
│   │       ├── CTASection.jsx
│   │       ├── HeroSection.jsx
│   │       └── ServicesSection.jsx
│   ├── data/
│   │   └── siteData.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Catalog.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vercel.json
```

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

The included `vercel.json` rewrite supports React Router routes on Vercel refresh/direct navigation.

## Update contact information

Edit `src/data/siteData.js`:
- WhatsApp number (international format without `+`)
- Display phone number
- Office address
- Service list and social links

The contact form opens WhatsApp with a pre-filled enquiry message. No backend/database is connected yet.
