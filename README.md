# Admel

Official website for Admel, an IT solutions company delivering web, SaaS,
cloud, AI, automation, networking, security, and technology advisory services.

## Technology

- Next.js
- TypeScript
- React
- CSS
- Vercel

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

The website is deployed on Vercel:
[admel-xi.vercel.app](https://admel-xi.vercel.app)

Pushes to `main` deploy automatically through the connected GitHub repository.

## Contact form

The form uses Resend for server-side delivery and falls back to the visitor's
email application until `RESEND_API_KEY` is configured. Copy `.env.example` to
`.env.local` for local development, and add the same values to Vercel for
production.

## Contact

- Email: [admeltech@gmail.com](mailto:admeltech@gmail.com)
- Phone: [+234 811 691 0807](tel:+2348116910807)
