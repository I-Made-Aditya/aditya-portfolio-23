# Aditya's Portfolio

Vue 3 + Vite + Bootstrap 5, using JavaScript (no TypeScript).

## Getting Started
Requires Node.js 22.12 or later.

```bash
npm install
npm run dev      # or: npm run serve
```
Open http://localhost:5173

## What to Customize
| Item | File |
| --- | --- |
| Name, tagline, photo, and contact details | `src/data/profile.js` |
| Journey history | `src/data/journey.js` |
| Projects in Building | `src/data/building.js` |
| Blog posts | `src/content/posts/` |
| Photos | Put them in `public/`, then update `avatar` in `profile.js` |

## Writing a New Blog Post
1. Create a folder, for example `src/content/posts/machine-monitoring/`.
2. Create a `README.md` file inside it:

```md
---
title: Machine Monitoring with Node-RED
date: 2027-01-15
icon: bi-cpu
---

Write your project story here.
```
3. Save the file. The post will appear automatically, sorted from newest to oldest.

Images: put them in `public/images/`, then use `![description](images/photo.png)`.

## Deployment
**Vercel (easiest):** Push to GitHub, then import the project at vercel.com.
Vercel detects the Vite preset automatically. Each `git push` triggers a new deployment.

**GitHub Pages:** Run `npm run build`, then publish the contents of the `dist/` folder
(using GitHub Actions or the `gh-pages` branch).

The website is public, so do not include confidential company information in blog posts.
