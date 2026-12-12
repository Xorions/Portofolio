# Rakha — 3D Developer Portfolio

Starter portfolio built with React, TypeScript, Vite, React Three Fiber, Drei, Framer Motion, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Personalize before publishing

1. In `src/App.tsx`, replace `YOUR_EMAIL@example.com` with the email address you want to publish.
2. Add your CV PDF as `public/cv-rakha.pdf`, then add a "Download CV" link in the hero if desired.
3. Update project source links to the exact repositories for Ruang ITERA, Tera Esports, and the Telegram bot. Current source links intentionally point to your GitHub repositories page because exact repository URLs were not confirmed.
4. Confirm the education semester/date and organizational titles are current.
5. Replace the CSS-built project previews with real screenshots when available.

## 3D scene

`src/Scene.tsx` contains a procedural metallic-blue 3D sculpture, so no external model file is required. It responds subtly to pointer movement. To use a custom model later, export it as `.glb` and load it with Drei's `useGLTF`.

## Deploy

- **Vercel:** Import the GitHub repository; framework preset Vite, build command `npm run build`, output directory `dist`.
- **Netlify:** Build command `npm run build`, publish directory `dist`.

The project is a front-end portfolio starter. It does not include a backend contact form.
