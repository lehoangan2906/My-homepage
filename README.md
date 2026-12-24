# Personal homepage

Research portfolio of Lê Hoàng An (Edward): introduction, bio and projects.

Built with Next.js as a static site (`next build` writes `out/`), so it can be hosted on Vercel, GitHub Pages or any static host.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## Edit the content

All text lives in two files; the pages only render it.

- `content/profile.js`: name, introduction, research interests, bio timeline, links.
- `content/profile.js` also holds experience and education.
- `content/projects.js`: projects; each gets its own page under `/projects/<slug>`.

Images go in `public/images/`.
