# Ajay's portfolio

My personal website: who I am, where I've worked, and what I've built.

![The name Ajay split around a drawing of a crab, on a black and yellow poster](src/app/opengraph-image.png)

- **Open source contributions stay current.** My pull requests load from GitHub, refresh about once an hour, and show whether each one is merged or still open.
- **The crab is a button.** Click it for more artwork.
- **It is built to be accessible.** The site fits screens from 320px wide, works with just a keyboard, has labels for screen readers, and respects the reduced motion setting.

Built with Next.js, React, TypeScript, Tailwind CSS and shadcn/ui.

## Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site and reloads it as you edit |
| `npm run build` | Makes the finished version |
| `npm start` | Runs the finished version |
| `npm run lint` | Checks the code for common mistakes |
| `npm run typecheck` | Checks the TypeScript types |

To show the site through a tunnel, use `npm run build` and `npm start`. The development server blocks its scripts for other addresses, so buttons won't work there.

## Change the content

Almost all the text lives in `src/content`, separate from the layout:

| File | What's in it |
| --- | --- |
| `site.ts` | Name, email, links, menu and search description |
| `hero.ts` | Role, introduction, tags and scrolling strip |
| `about.ts` | Strengths, skills and saved pull requests |
| `experience.ts` | Jobs, hackathons and education |
| `projects.ts` | Projects and their previews |
| `contact.ts` | Contact heading and text |

Project screenshots are in `src/assets`. Colours and animations are in `src/app/globals.css`.

The share image, `src/app/opengraph-image.png`, is a picture, so replace it if the name or role changes.

## Pull requests from GitHub

This works without any setup. If GitHub can't be reached, the site shows the merged pull requests saved in `about.ts`.

GitHub limits how often it can be asked without an account. To raise that limit, set `GITHUB_TOKEN` to a [fine-grained token](https://github.com/settings/personal-access-tokens) with read-only access to public repositories. Put it in `.env.local` on your computer, or in your host's environment variables. Never commit it.

## Credits

The poster style is inspired by [Youssef Ali's portfolio](https://youssef-ali.vercel.app/).

I built this site with [Claude Code](https://claude.com/claude-code), reviewing and testing each part as it was made.
