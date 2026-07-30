# Salayan Creative Website

[![Live preview](public/site-preview.png)](https://salayan.com)

A production-ready marketing website for **Salayan**, a full-service creative agency offering web design, branding, graphic design, and digital marketing. Built as a high-performance single-page application with immersive 3D visuals, multilingual support, and a portfolio gallery showcasing 150+ design works across 14 categories.

Originally derived from a modern portfolio template, this project was fully transformed into a business-facing agency site with custom branding, internationalization, and deployment flexibility for both static hosting and Node.js environments.

## Main Features

- **Immersive hero experience** — WebGL displacement sphere with custom GLSL shaders and animated discipline rotator
- **3D device showcases** — Interactive laptop and phone models (Three.js + Draco compression) for service highlights
- **Portfolio gallery** — Category grid, image gallery, and full-screen lightbox with externally hosted assets
- **Multilingual UI** — English, Arabic, and Persian with full RTL layout support
- **Dark / light themes** — Persistent theme toggle with design-token-driven CSS custom properties
- **Contact form** — Client-side EmailJS integration with honeypot spam protection and form validation
- **Component library** — Storybook workspace with 15+ documented UI components
- **SEO & PWA ready** — Meta tags, Open Graph, sitemap, manifest, and semantic HTML structure
- **Static-first deployment** — SPA build output deployable to any shared host, CDN, or Node.js server

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Remix](https://remix.run/) 2.x (SPA mode) |
| UI | React 18 |
| 3D Graphics | Three.js, three-stdlib, custom GLSL shaders |
| Animation | Framer Motion |
| Styling | CSS Modules, PostCSS custom media |
| Content | MDX with remark/rehype plugins |
| Email | EmailJS (client-side) |
| Tooling | Vite 5, Storybook 7, ESLint, Prettier |
| Runtime | Node.js ≥ 19.9 |

## Architecture

The application runs as a **client-side SPA** (`ssr: false` in Vite config), producing static assets suitable for Apache/Nginx shared hosting while retaining Remix routing and code-splitting benefits.

```
┌─────────────────────────────────────────────────────────┐
│  Browser (SPA)                                          │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │ ThemeProvider│  │LanguageProvider│ │ Remix Router  │  │
│  └─────────────┘  └──────────────┘  └───────────────┘  │
│         │                │                  │           │
│  ┌──────┴────────────────┴──────────────────┴────────┐  │
│  │ Routes: Home · Portfolio · Contact · Articles     │  │
│  └───────────────────────────────────────────────────┘  │
│         │                                               │
│  ┌──────┴──────┐  ┌────────────┐  ┌─────────────────┐  │
│  │ Three.js 3D │  │ Framer Motion│  │ EmailJS (contact)│  │
│  └─────────────┘  └────────────┘  └─────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Project Structure

```
salayan-creative-website/
├── app/
│   ├── assets/              # Fonts, images, video, 3D textures
│   ├── components/          # Reusable UI (Button, Model, Carousel, …)
│   ├── hooks/               # Custom React hooks
│   ├── layouts/             # Navbar, footer, error, post layouts
│   ├── routes/
│   │   ├── home/            # Hero, services, about sections
│   │   ├── portfolio/       # Gallery + portfolio-data.js
│   │   ├── contact/         # EmailJS contact form
│   │   └── articles/        # MDX blog posts
│   ├── utils/               # i18n, meta, MDX, style helpers
│   ├── config.json          # Site-wide branding & contact info
│   └── root.jsx             # App shell, providers, error boundary
├── public/                  # Static assets, .htaccess, PWA manifest
├── scripts/                 # Dev helpers, Draco decoder setup
├── .storybook/              # Component documentation workspace
├── vite.config.js           # Remix + MDX + Vite configuration
└── server.js                # Optional Express server for Node.js hosting
```

## Getting Started

### Prerequisites

- **Node.js** ≥ 19.9.0
- **npm** ≥ 9.6.3

### Installation

```bash
git clone https://github.com/elmira-ashrafi/salayan-creative-website.git
cd salayan-creative-website
npm install
```

### Development

```bash
npm run dev
```

The dev server starts at [http://localhost:7777](http://localhost:7777).

### Storybook

Browse and develop UI components in isolation:

```bash
npm run dev:storybook
```

Opens at [http://localhost:6006](http://localhost:6006).

## Usage

### Site Configuration

Edit `app/config.json` to update agency name, contact details, social links, and repository URL:

```json
{
  "name": "Salayan",
  "role": "Creative Agency",
  "url": "https://salayan.com",
  "email": "info@salayan.com",
  "whatsapp": "+49…",
  "instagram": "https://…"
}
```

### Portfolio Data

Portfolio categories and image URLs are defined in `app/routes/portfolio/portfolio-data.js`. Images are hosted externally (Flickr) to keep the repository lightweight.

### Translations

All UI strings live in `app/utils/i18n.js` under the `translations` object for `en`, `ar`, and `fa` locales.

### Contact Form (EmailJS)

The contact page uses [EmailJS](https://www.emailjs.com/) for serverless email delivery. Before deploying:

1. Create a free EmailJS account and connect an email service
2. Create an email template with `from_email` and `message` variables
3. Update credentials in `app/routes/contact/contact.jsx`:

```javascript
const EMAILJS_SERVICE_ID = 'your_service_id';
const EMAILJS_TEMPLATE_ID = 'your_template_id';
const EMAILJS_PUBLIC_KEY = 'your_public_key';
```

See `EMAILJS_SETUP.md` for a detailed walkthrough.

## API Overview

This is a **frontend-only application** with no custom backend API. External integrations:

| Integration | Purpose | Configuration |
|-------------|---------|---------------|
| EmailJS | Contact form submissions | `app/routes/contact/contact.jsx` |
| Flickr (CDN) | Portfolio image hosting | `app/routes/portfolio/portfolio-data.js` |

## Testing

There is no automated test suite in this project. Component quality is maintained through:

- **Storybook** — visual development and a11y addon (`npm run dev:storybook`)
- **ESLint** — static analysis with React, JSX a11y, and import plugins

```bash
npx eslint app/
```

## Deployment

### Static Hosting (Recommended)

Build the SPA and deploy the `build/client` directory:

```bash
npm run build
```

Upload the contents of `build/client/` to your web root (`public_html`, `www`, etc.). An `.htaccess` file is included for Apache rewrite rules.

See `DEPLOY_TO_SHARED_HOSTING.md` for step-by-step shared hosting instructions.

### Node.js Server

For environments that support Node.js:

```bash
npm run build
npm start
```

The Express server listens on port `3000` by default (configurable via `PORT`).

### Environment Variables

Copy `.env.example` to `.env` for local Node.js server configuration:

| Variable | Description |
|----------|-------------|
| `NODE_ENV` | `development` or `production` |
| `PORT` | Server port (default: `3000`) |
| `SESSION_SECRET` | Random string for session encryption |

> **Note:** The contact form uses EmailJS credentials configured directly in source code, not environment variables.

## Design Highlights

- **Displacement sphere** — Custom vertex/fragment shaders with mouse-reactive distortion
- **Device models** — Reusable `Model` component rendering textured 3D laptops and phones
- **Decoder text** — Scramble-decode animation for headings
- **Intersection observers** — Scroll-triggered section reveals without heavy animation libraries
- **Design tokens** — Centralized theme system with responsive breakpoint overrides

## Related Projects

- [salayan-corporate-cms](https://github.com/elmira-ashrafi/salayan-corporate-cms) — Laravel CMS and blog backend for Salayan

## Author

**Elmira Ashrafi**

- GitHub: [@elmira-ashrafi](https://github.com/elmira-ashrafi)
- Email: elmiraashrafiiii@gmail.com

## License

This project is licensed under the [MIT License](LICENSE).
