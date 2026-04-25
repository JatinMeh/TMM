# 🎬 VidNest — Free Streaming Website

A modern, full-featured streaming site built with **React + Vite**.
Powered by the **TMDB API** for metadata and the **VidNest API** for video embeds.

---

## 📁 Project Structure

```
vidnest/
├── index.html
├── vite.config.js
├── package.json
├── .env                        ← YOUR API KEY GOES HERE
└── src/
    ├── main.jsx                ← App entry point
    ├── App.jsx                 ← Root component + routing
    ├── index.css               ← Global styles & CSS variables
    ├── utils/
    │   └── tmdb.js             ← TMDB API calls + embed URL builder
    ├── hooks/
    │   └── useTmdb.js          ← React hooks for data fetching + search
    ├── components/
    │   ├── Navbar.jsx/.css     ← Top navigation bar
    │   ├── Hero.jsx/.css       ← Auto-rotating hero section
    │   ├── MediaCard.jsx/.css  ← Individual movie/show card
    │   ├── MediaGrid.jsx/.css  ← Responsive card grid
    │   ├── Section.jsx/.css    ← Titled section with grid
    │   ├── PlayerModal.jsx/.css← Video player modal
    │   └── Footer.jsx/.css     ← Footer
    └── pages/
        ├── Home.jsx            ← Homepage (trending, top rated)
        ├── Movies.jsx          ← Movies browse page
        ├── TvShows.jsx         ← TV Shows browse page
        ├── Anime.jsx           ← Anime browse page (AniList API)
        └── BrowsePage.module.css
```

---

## 🚀 Setup Guide (Step by Step)

### Step 1 — Install Node.js

You need **Node.js 18+**. Check if you have it:

```bash
node --version
```

If not, download it from https://nodejs.org (choose the LTS version).

---

### Step 2 — Get a TMDB API Key (Free)

1. Go to https://www.themoviedb.org/signup and create a free account
2. After signing in, go to: https://www.themoviedb.org/settings/api
3. Click **"Create"** → choose **"Developer"**
4. Fill in the form (you can put "Personal project" for everything)
5. Copy your **API Key (v3 auth)** — it looks like: `a1b2c3d4e5f6...`

---

### Step 3 — Configure Your API Key

Open the `.env` file in the project root and replace the placeholder:

```env
VITE_TMDB_API_KEY=paste_your_key_here
VITE_EMBED_BASE=https://vidnest.fun
```

⚠️ Never share your `.env` file or commit it to GitHub.

---

### Step 4 — Install Dependencies

Open your terminal in the project folder and run:

```bash
npm install
```

This installs React, React Router, and Vite.

---

### Step 5 — Start the Dev Server

```bash
npm run dev
```

Open your browser at **http://localhost:5173**. The site is now running! 🎉

---

## 🏗️ Build for Production

When you're ready to deploy:

```bash
npm run build
```

This creates a `dist/` folder with your production-ready site.

To preview it locally:

```bash
npm run preview
```

---

## ☁️ Deploy (Free Options)

### Vercel (Easiest)
1. Push your code to GitHub (don't push `.env`!)
2. Go to https://vercel.com → Import your repo
3. Add your environment variable: `VITE_TMDB_API_KEY` = your key
4. Click Deploy ✅

### Netlify
1. Push to GitHub
2. Go to https://netlify.com → Add new site → Import from Git
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add env var `VITE_TMDB_API_KEY` in Site Settings → Environment Variables

### GitHub Pages (Static)
```bash
npm run build
# Then push the dist/ folder to the gh-pages branch
```

---

## 🎨 Customization

### Change Colors
Edit `src/index.css` — all colors are CSS variables at the top:

```css
:root {
  --acc: #e8b84b;     /* Gold accent — change to any color you want */
  --c1: #0a0a0f;      /* Main background */
  /* ... */
}
```

### Change the Site Name
- `index.html` — update `<title>`
- `src/components/Navbar.jsx` — update the logo text
- `src/components/Footer.jsx` — update footer text

### Change Number of Results
In each page file (Movies.jsx, TvShows.jsx etc.), adjust `.slice(0, 18)` to show more/fewer cards.

### Add More Servers
In `src/components/PlayerModal.jsx`, edit the `SERVERS` array and `SERVER_LABELS` object.

---

## 🔧 How the Video Embed Works

The `buildEmbedUrl()` function in `src/utils/tmdb.js` constructs the VidNest iframe URL:

| Type   | URL Format |
|--------|-----------|
| Movie  | `https://vidnest.fun/movie/{TMDB_ID}` |
| TV     | `https://vidnest.fun/tv/{TMDB_ID}/{SEASON}/{EPISODE}` |
| Anime  | `https://vidnest.fun/anime/{ANILIST_ID}/{EPISODE}/{sub\|dub}` |

Query params like `?server=gama` are appended automatically when you switch servers.

---

## ❓ Troubleshooting

**"Failed to fetch" or no content showing**
→ Double-check your API key in `.env`. Make sure it starts with `VITE_`.

**Blank page after build**
→ If deploying to a subfolder, add `base: '/subfolder/'` to `vite.config.js`.

**Videos not playing**
→ The VidNest embed may not support all browsers with strict iframe policies. Try a different server in the player controls.

**Anime page not loading**
→ AniList API is free and requires no key. If it fails, it may be temporarily down.

---

## 📜 License

For personal/educational use only. Respect TMDB's and VidNest's terms of service.
