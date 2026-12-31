# Farhan Ahmed — Portfolio

Personal portfolio of Farhan Ahmed, creative visualizer. Built with Next.js, Tailwind CSS and a few React Bits / 21st.dev components.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit the content

Everything on the site comes from Markdown files, so most changes need no code:

- `content/profile.md`: name, headline, bio, skills, experience, achievements, the Projects list (worded like the CV) and the "Got bored?" side projects.
- `public/work/blender/`: the films and their posters. Add one there, then list it under `films` in the Blender Works project in `content/profile.md`.
- `content/projects/*.md`: one file per project (title, role, numbers, cover, folder images and the case-study text).
- `public/work/<project>/`: the project images. After adding or removing images, regenerate `content/gallery.json` so the gallery picks them up.

## Deploy

Import this repository on [Vercel](https://vercel.com/new); the defaults work as-is.
