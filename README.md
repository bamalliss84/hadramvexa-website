# HadramVexa | حضرم فيكسا

Official bilingual (Arabic-first) website for HadramVexa Software & Technology.

## Workflow
- `main`: stable website
- `develop`: development and preview

## Visual identity
- Arabic: IBM Plex Sans Arabic; English: IBM Plex Sans
- Navy: `#051525`; turquoise: `#00D9CC`
- Arabic is the default language (RTL); English is LTR
- Responsive, mobile-first, dark-first, accessible

## Development

```bash
npm install
npm run dev
npm run build
```

Cloudflare Pages setup: framework **Astro**, build command `npm run build`, output directory `dist`. Preview branch: `develop`. Do not publish the site until legal/privacy text and contact delivery are configured.

Assets: the approved logo belongs in `public/assets/logo-web.webp` and `public/assets/favicon.ico`. The assets must be added before public release.
