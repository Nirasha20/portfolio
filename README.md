# IT Portfolio (Next.js)

A simple, responsive portfolio website built with Next.js 15, React 19, and Tailwind CSS v4 utilities. Content is driven from `app/data/profile.js` so you can update your info easily.

## Quickstart

- Install dependencies:

```bash
npm install
```

- Run the development server:

```bash
npm run dev
```

- Open `http://localhost:3000` in your browser.

## Customize

- Update your profile data in `app/data/profile.js` (name, summary, links, skills, education, experience, projects).
- Replace the placeholder `public/avatar.svg` with your photo or avatar.
- If you have a CV PDF, save it as `public/cv.pdf` so the navbar "Download CV" button works.

## Deploy

Deploy to Vercel:

```bash
npm run build
```

Then create a new project on Vercel and import this repo.
