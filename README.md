<div align="center">

# 👋 Shravan Kapoor — Portfolio

**My personal site: experience, projects, skills and a way to get in touch.**

[**▶ Visit the live site**](https://portfolio-shravankapoor1-5863.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_v4-38B2AC?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

<!-- Add a screenshot of the homepage here: ![Portfolio homepage](docs/screenshot.png) -->

## ✨ Features

- **One-page layout** — hero, experience, projects, skills, education and contact
- **Light / dark theme** toggle
- **Working contact form** (Web3Forms) — messages land in my inbox, no backend needed
- **Downloadable résumé** (`public/resume.pdf`)
- **SEO basics** — generated `sitemap.xml` and `robots.txt`
- **Content-driven** — every word on the site comes from one typed data file, so updating it never means touching components

## 🗂️ How it's organised

```
src/
├── lib/data.ts        # ← ALL site content: profile, experience, projects, skills, education
├── app/
│   ├── page.tsx       # assembles the sections
│   ├── layout.tsx     # fonts, metadata, theme
│   ├── sitemap.ts · robots.ts
└── components/        # Hero, Experience, Projects, Skills, Education, ContactForm, ThemeToggle, Nav, Footer
```

To update the site, edit **`src/lib/data.ts`** only.

## 🚀 Run locally

```bash
git clone https://github.com/ShravanKapoor/portfolio.git
cd portfolio
npm install
npm run dev        # http://localhost:3000
```

## ☁️ Deploy

Import the repo into [Vercel](https://vercel.com) with the default Next.js settings. Every push to
`main` redeploys, and every pull request gets its own preview URL.

## 🛣️ Coming next

- [ ] Live GitHub data (pinned repos, contribution graph)
- [ ] An "ask my portfolio" AI assistant (RAG over my projects and experience)
- [ ] Individual deep-dive pages for each project
- [ ] Open Graph images and analytics

## 📬 Contact

[LinkedIn](https://www.linkedin.com/in/shravan-kapoor-b2b78a273/) · [GitHub](https://github.com/ShravanKapoor) · or use the form on the [site](https://portfolio-shravankapoor1-5863.vercel.app)
