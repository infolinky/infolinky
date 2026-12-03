# GitHub Pages Deployment Guide (`https://infolinky.github.io/`)

InfoLinky is configured to deploy as a static website at:

- **Website URL:** `https://infolinky.github.io/`
- **Repository:** `infolinky/infolinky`
- **Vite Base Path:** `/`

---

## How Root & Refresh Routing Work

- `vite.config.ts` sets `base: "/"` for all production builds (`npm run build` and `npm run build:gh-pages`).
- `public/404.html` intercepts direct refreshes on nested routes (for example, `https://infolinky.github.io/tools/pdf-tools`) and redirects cleanly into `index.html?p=...`.
- `src/lib/router.tsx` restores the requested root route and displays InfoLinky's custom React 404 page if the route does not exist.

---

## Choose One Deployment Method

GitHub Pages supports two ways to publish a Vite/React site. **Pick only one method** below—do not enable both at the same time.

| Method | Who builds `dist/`? | GitHub Pages **Source** Setting | Branch Setting |
| --- | --- | --- | --- |
| **Option A: Manual `gh-pages` Branch** | You build locally on your computer and push `dist/` | **Deploy from a branch** | Branch: `gh-pages`, Folder: `/ (root)` |
| **Option B: GitHub Actions (Automated)** | GitHub builds `dist/` automatically on every push to `main` | **GitHub Actions** | None (handled by workflow) |

> **Important for Beginners:** Never select **`main`** with **`/ (root)`** in GitHub Pages settings for this project. Your `main` branch contains raw React/TypeScript source files (`src/`, `index.html`), not the compiled production website inside `dist/`.

---

## Option A: Manual Deployment Using the `gh-pages` Branch

Use this option if you want to build the site on your own computer and upload only the finished `dist/` files to a `gh-pages` branch.

### Step 1: Install dependencies on your computer
Make sure `package.json`, `package-lock.json`, and `.npmrc` are in the project folder, then run:
```bash
npm ci
```
*(If you prefer standard install, `npm install` also works. `.npmrc` is included so `npm ci` resolves cleanly without modifying existing package versions.)*

### Step 2: Configure optional public keys (optional)
If you want Web3Forms, Google Analytics 4, Search Console, or an external backend API URL baked into the build, copy `.env.example` to `.env` and fill in your `VITE_*` values:
```bash
cp .env.example .env
```

### Step 3: Build the production site for `/`
Run the production build command:
```bash
npm run build
```
*(Or `npm run build:gh-pages`; both build with `base: "/"`.)*
This creates the compiled static website inside the `dist/` folder with root `/` asset paths.

### Step 4: Push the `dist/` folder to the `gh-pages` branch
Run:
```bash
npx gh-pages -d dist
```
This creates (or updates) a separate `gh-pages` branch on GitHub containing **only** the compiled files from `dist/`.

### Step 5: Configure GitHub Pages Settings (Option A)
1. Open your repository on GitHub (`https://github.com/infolinky/infolinky`).
2. Click **Settings** (top tab) → **Pages** (left sidebar).
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, select **`gh-pages`** and **`/ (root)`**, then click **Save**.
5. Wait 1–3 minutes and open `https://infolinky.github.io/`.

---

## Option B: Automated Deployment Using GitHub Actions

Use this option if you want GitHub to rebuild and publish your site automatically every time you push code to the `main` branch. You do **not** need a `gh-pages` branch for this method.

### Step 1: Configure GitHub Pages Settings (Option B)
1. Open your repository on GitHub (`https://github.com/infolinky/infolinky`).
2. Click **Settings** → **Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions** (not "Deploy from a branch").

### Step 2: Add optional repository secrets (only if using them)
If you use Web3Forms, Google Analytics, or a backend URL:
1. Go to **Settings → Secrets and variables → Actions → Repository secrets**.
2. Add any needed variables such as `VITE_WEB3FORMS_ACCESS_KEY`, `VITE_GA4_MEASUREMENT_ID`, or `VITE_API_BASE_URL`.

### Step 3: Add the workflow file to your repository
Create `.github/workflows/deploy.yml` in your repository with the following contents:

```yaml
name: Deploy InfoLinky to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Build for GitHub Pages (/)
        run: npm run build:gh-pages
        env:
          VITE_WEB3FORMS_ACCESS_KEY: ${{ secrets.VITE_WEB3FORMS_ACCESS_KEY }}
          VITE_GA4_MEASUREMENT_ID: ${{ secrets.VITE_GA4_MEASUREMENT_ID }}
          VITE_GSC_VERIFICATION: ${{ secrets.VITE_GSC_VERIFICATION }}
          VITE_API_BASE_URL: ${{ secrets.VITE_API_BASE_URL }}

      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### Step 4: Push to `main`
Commit and push your changes (including `package.json`, `package-lock.json`, and `.npmrc`) to the `main` branch. GitHub Actions will run automatically, build `dist/` with `/`, and publish to `https://infolinky.github.io/`.
