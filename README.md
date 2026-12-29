# jy-page

Personal homepage and engineering portfolio for Johnson Ye.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Update content

Edit the data modules. The page reads from these files:

- `src/data/site.ts` for name, bio, and contact links
- `src/data/work.ts` for featured systems
- `src/data/experience.ts` for roles and education
- `src/data/skills.ts` for technical focus
- `src/data/posts.ts` for future writing

To add a featured system, append an object to `work` in `src/data/work.ts`.

## Resume and photo

- Current resume: `public/Johnson_Ye_Resume_2026.pdf`
- Profile photo slot: `public/avatar.jpg`

If `avatar.jpg` is missing or fails to load, the hero shows a JY monogram.

## Copy rule

Do not use em dashes or en dashes in site copy. Use a hyphen, comma, or period.

## GitHub Pages

The site is built for the custom domain `johnsonye.com`, which serves from the site root.

1. Push this repository to GitHub.
2. In the repository settings, set Pages to deploy from GitHub Actions.
3. Point the domain DNS at GitHub Pages. `public/CNAME` is copied into the build output.
4. Pushes to `main` run `.github/workflows/deploy.yml`.
