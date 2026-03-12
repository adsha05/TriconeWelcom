# Tricone Marketing Site

This repository packages the original single-file React marketing page into a deployable Vite app.

## Project structure

- `index.html` mounts the application.
- `src/main.jsx` boots React.
- `src/App.jsx` wires the page into the app shell.
- `src/components/TriconeMarketing.jsx` contains the landing page component.
- `src/styles/base.css` contains base document styles.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The production-ready static files are generated in `dist/`.

## Deployment

This is a static Vite app, so it can be deployed directly to:

- Vercel
- Netlify
- Cloudflare Pages
- Any static hosting provider that serves the `dist/` directory

Typical build settings:

- Build command: `npm run build`
- Publish directory: `dist`

## Deploy to tricone.dev with Vercel

Install dependencies, then create the first production deployment:

```bash
npm install
npm run deploy:vercel
```

After the project exists on Vercel, attach the domain:

```bash
vercel domains add tricone.dev <your-project-name>
vercel domains add www.tricone.dev <your-project-name>
vercel domains inspect tricone.dev
```

If DNS is managed outside Vercel, configure the DNS records shown by `vercel domains inspect`.

Typical Vercel DNS values for an apex domain and `www` are:

- `A` record for `@` -> `76.76.21.21`
- `CNAME` record for `www` -> `cname.vercel-dns-0.com`

After DNS verifies, Vercel provisions SSL automatically. This matters for `.dev` domains because HTTPS is required.
