# Monthsary Website 💗

A romantic monthsary website for Jea. Static HTML/CSS/JS — no build step required.

## What's inside

- **`index.html`** — page structure and copy
- **`styles.css`** — all the styling
- **`script.js`** — counter logic, scroll animations, and the heart-rain easter egg

## What to customize

### 1. Anniversary date (`script.js`, line 4)
Already set to **March 12, 2026**. Change if needed:
```js
const ANNIVERSARY = new Date('2026-03-12T00:00:00');
```

### 2. Letter copy (`index.html`)
Rewrite the letter in your own voice. Add real details — inside jokes, specific memories, things only she would understand.

### 3. Timeline (`index.html`)
Replace the placeholder text in `.moment` blocks with real moments from your story.

### 4. Photos (`index.html`)
Add a `photos/` folder, then replace each placeholder div:
```html
<!-- Before -->
<div class="photo-placeholder">[ photo 1 ]</div>

<!-- After -->
<img src="photos/your-photo.jpg" alt="">
```

### 5. Spotify playlist (`index.html`)
Get the embed code from Spotify (Share → Embed playlist) and replace the `.playlist-placeholder` div:
```html
<iframe src="https://open.spotify.com/embed/playlist/YOUR_PLAYLIST_ID"
  width="100%" height="380" frameborder="0"
  allow="encrypted-media"></iframe>
```

### 6. Reasons (`index.html`)
Personalize the 8 reasons. Be specific — generic ones lose impact.

## Easter egg 🥚
Click on "Jea" in the hero section **5 times** → hearts fall from the sky.

## Deploy

### Option 1: Vercel (recommended)
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```
Then connect the repo to Vercel — it'll auto-deploy. Custom domain works too.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 3: Netlify
Drag the folder into [app.netlify.com](https://app.netlify.com) — done.

### Option 4: GitHub Pages
Push to GitHub → Settings → Pages → enable from `main` branch.

## Local preview
Just open `index.html` in a browser, or run any static server:
```bash
npx serve .
# or
python3 -m http.server 8000
```

---

Made with 💗 for Jea
