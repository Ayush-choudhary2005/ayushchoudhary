# Ayush Choudhary's portfolio

A small desktop OS where every project is an app you can play with. React and Vite on the front, one Node function on the back, hosted on Vercel.

## Run it

```sh
npm install
npm run dev     # site and API together
npm test        # API tests
npm run build
```

## Change it

- `src/data.js`: all projects, jobs, skills and links.
- `src/apps.jsx`: what each window shows, and the terminal commands.
- `src/toys.jsx`: the interactive part of each project.
- `src/icons.jsx`: the icons.
- `src/Tour.jsx`: the guided tour. Edit the lines and steps in `script` at the top.
- `src/Wallpaper.jsx`: the dot-matrix name.
- `api/github.js`: the recent-repositories API, cached for 30 minutes on Vercel.
- `api/readme.js`: each project's README from GitHub, cached for an hour. New projects in `src/data.js` are included automatically.

To add a resume download, save a version without your phone number as `public/resume.pdf` and set `resume: '/resume.pdf'` in `src/data.js`.

## Deploy it

Import the repository in Vercel and keep the detected Vite settings. `GITHUB_TOKEN` is optional: a token with no scopes raises GitHub's API limit from 60 to 5,000 requests an hour.
