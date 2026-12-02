# Tej Kalola — Developer Portfolio

Personal software engineering portfolio built with React 19, Vite 8, Tailwind CSS v4, and Framer Motion.

Live site: https://tejkalola.netlify.app/

## Tech Stack

- **Frontend:** React 19, React Router DOM 7, Tailwind CSS v4, Framer Motion
- **Icons:** Lucide React, React Icons
- **Contact Form:** EmailJS (`@emailjs/browser`)
- **Live Stats:** Axios (Codeforces & LeetCode public APIs with verified fallbacks)
- **Build Tool:** Vite 8 (requires Node.js `>=20.19.0` or `>=22.12.0`)

## Local Development

```bash
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env` for local EmailJS contact form functionality:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

> Do not commit `.env` to version control. Configure these same three `VITE_EMAILJS_*` variables in Netlify **Site configuration -> Environment variables** before deploying.

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Netlify Deployment

Configured via [`netlify.toml`](./netlify.toml) and [`public/_redirects`](./public/_redirects):

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `22` (`NODE_VERSION = "22"`)
- **SPA Redirects:** `/* -> /index.html` (`200`)
