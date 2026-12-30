# Portfolio site

Source of my portfolio: a static page built from `content.json`, with no dependencies.

## Change something

1. Edit `content.json`. Set `"show": true` on a project to display it. For a picture, save a 1200×720 file as `src/img/name.webp` and add `"image": "name"` and an `"alt"` text.
2. Run `npm test`. It builds the site into `dist/` and checks it.
3. Preview with `python3 -m http.server 8000 -d dist`, then open http://localhost:8000.
4. Commit and push. Vercel publishes the new version.

| File | Purpose |
|---|---|
| `content.json` | All text and links, except the demo |
| `build.js` | Turns the content into `dist/index.html` |
| `src/` | Styles, icon, pictures and the row lock demo |
| `vercel.json` | Build settings and security headers |

## First deployment on Vercel (free Hobby plan)

1. Push this folder to a GitHub repository.
2. On vercel.com, sign in with GitHub and choose **Add New > Project**.
3. Import the repository and press **Deploy**. The settings come from `vercel.json`.
