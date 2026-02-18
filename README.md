# customerinsight

10 powerful actions for entrepreneurs — swipeable card deck built with React + Vite.

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

### Option 1 — Vercel CLI (fastest)

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Vite and sets everything up.

### Option 2 — GitHub + Vercel Dashboard

1. Push this folder to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/customerinsight.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Vercel detects Vite automatically — click **Deploy**

No extra configuration needed. The `vercel.json` is already set up.

## Build

```bash
npm run build      # outputs to /dist
npm run preview    # preview production build locally
```
