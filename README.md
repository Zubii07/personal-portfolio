# Muhammad Zohaib: portfolio

Personal portfolio with project case studies. Built with React, TypeScript, Vite and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # type-check and production build in dist/
```

## Edit the content

| What | Where |
| :--- | :--- |
| Name, email, social links, CV path | `src/data/contact.ts` |
| About text, interests and capabilities | `src/data/about.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Experience | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Colors for both themes | `src/index.css` |
| Project images | `public/projects/<project>/` |

Planned features go in a project's `planned` list so they are never shown as finished.

## Contact form

By default the form checks the message and opens the visitor's email app with it filled in. To send directly from the
page, set `VITE_CONTACT_ENDPOINT` to a form service that accepts JSON (see `.env.example`) and rebuild.

## Deploy

The site is set up for Vercel. `vercel.json` sends every route to `index.html`, so links such as
`/projects/medsupply` can be opened directly.
