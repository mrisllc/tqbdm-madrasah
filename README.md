# Talimul Quran Girls' Dakhil Madrasah (TQBDM) Portal

Official bilingual (**Bengali / English**) web portal, Progressive Web App (PWA), and Android WebView application for **Talimul Quran Girls' Dakhil Madrasah**, Tetaiya Jaliya Baper Para, Khurushkul, Cox's Bazar Sadar, Cox's Bazar (EIIN: `138492`, Madrasah Code: `54210`, Est. `2015`).

## Features

- **Strict Bilingual Support (`bn` / `en`)**: Complete UI translation and isolation between Bengali and English modes.
- **Light & Dark Theme**: Instant Light/Dark mode toggle with saved user preference and print-safe white styling.
- **Public Madrasah Portal**: Hero slider, notice board, teacher & committee directory, online admission form with receipt preview, admit card generator, exam results portal, daily diary sheets, and gallery.
- **Role-Based Portals**: Admin Console, Teacher Workspace, and Guardian Portal with offline-friendly local persistence.
- **PWA & Android Ready**: Installable web app (`manifest.webmanifest` + `sw.js`) and Android wrapper (`android/`).

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

The development server runs at `http://localhost:3000`.

### Type Check & Production Build

```bash
npm run lint
npm run build
```

## GitHub Pages Deployment

Pushing to `main` or `master` automatically triggers `.github/workflows/deploy-pages.yml`:
1. Installs dependencies and runs `npm run lint` + `npm run build`
2. Copies `dist/index.html` to `dist/404.html` for clean fallback routing
3. Deploys `dist/` (including `.nojekyll`, PWA icons, and assets) to **GitHub Pages**

> **Note:** In your GitHub repository settings, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

## Android APK Build

Pushing to `main`/`master` or creating a `v*` tag triggers `.github/workflows/build-android.yml` to sync web assets and compile Debug & Release APKs via Gradle.

To build locally with Node.js, JDK 17, Android SDK, and Gradle 8.10+:

```bash
npm run build
npm run sync:android
gradle -p android assembleDebug assembleRelease --no-daemon
```
