# GEMAR OS — Developer Portfolio

A responsive, operating-system-inspired developer portfolio built with Vue 3, Vite, JavaScript, Vue Router, Bootstrap utilities, and Bootstrap Icons.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository into Vercel.
3. Use the default Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Deploy. `vercel.json` includes an SPA rewrite so direct visits to nested routes resolve to the Vue application.

## Personalize the portfolio

Portfolio content is separated from UI components:

- `src/data/profile.js` — name, title, introduction, education, journey, contact links, availability.
- `src/data/projects.js` — project descriptions, statuses, technologies, screenshots, repository and live URLs.
- `src/data/skills.js` — skill groups and familiarity classifications.
- `src/data/services.js` — service descriptions and scope.
- `src/data/activity.js` — current focus and factual activity notes.

Replace all `Your Name`, blank contact details, example profile links, and "Add..." values before publishing. The initial project descriptions are editable starting points; update them to accurately describe your own contribution and project state. Empty repository/live URLs are intentionally not rendered as buttons.

Add optimized project images to `public/images/` and update each project's `image` value. The included SVG covers are original local placeholders, not screenshots of finished products. Add your profile photo and set `profile.avatar` to its public path if desired.

## Contact form setup

Without an endpoint, the contact form validates the fields and opens the visitor's configured email application using a `mailto:` link. It does **not** claim that a message was sent.

To enable direct form submission, configure `VITE_CONTACT_ENDPOINT` in the Vercel project environment and in a local `.env` file for development. The endpoint must be a secure HTTPS server-side service that:
- validates and rate-limits requests,
- applies spam protection,
- validates all fields again on the server,
- sends email using server-side credentials,
- returns a successful 2xx response only after accepting the message.

Never put email provider API keys or private credentials in `VITE_*` variables or frontend code. `VITE_*` values are public.

## Features

- Vue Router navigation with browser history and direct nested route support
- Responsive desktop dock and mobile bottom navigation
- Local-time clock and editable availability status
- Universal search (`Ctrl/Cmd + K`) with arrow-key navigation and Enter to open
- Safe allowlisted terminal (`Alt + T`) with `help`, `about`, `projects`, `skills`, `services`, `contact`, and `clear`
- Project grid/list modes, search, category/technology/status filters, sorting, and empty state
- Project detail routes
- Service-to-contact inquiry context
- Contact field validation and honest mailto fallback
- Reduced-motion support, semantic landmarks, labels, visible focus, and keyboard controls

## Notes

This is a frontend portfolio. Form validation in the browser is for usability, not security. Contact delivery requires a backend endpoint. Update the sitemap canonical host and robots sitemap URL to your real domain before launch.
