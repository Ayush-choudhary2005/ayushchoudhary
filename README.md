# Ayush Choudhary's portfolio

A painted Shekhawati haveli with a project behind every window. React and Vite on the front, one Node function on the back, hosted on Vercel.

## Run it

```sh
npm install
npm run dev     # site and API together
npm test        # API tests
npm run build
```

## Change it

- `src/data.js`: all projects, jobs, skills and links. The first project is the main gate.
- `src/art.jsx`: the illustrations.
- `api/github.js`: the recent-repositories API, cached for 30 minutes on Vercel.

To add a resume download, save a version without your phone number as `public/resume.pdf` and set `resume: '/resume.pdf'` in `src/data.js`.

## Deploy it

Import the repository in Vercel and keep the detected Vite settings. `GITHUB_TOKEN` is optional: a token with no scopes raises GitHub's API limit from 60 to 5,000 requests an hour.
