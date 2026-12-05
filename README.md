# ASTY

Website for the **ASTY** architecture and interior design studio ([asty.com.ua](https://www.asty.com.ua)).

## Stack

- **Framework:** Next.js (App Router, Cache Components, Partial Prefetching) & React
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/forms`) & local `Circe` fonts
- **Internationalization:** `next-intl` (`uk` default, `en`)
- **Forms & Email:** React Server Actions, Zod validation, Nodemailer

## Getting Started

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Configure environment variables for contact and career form emails by copying `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

   - `MAIL_USER` — Gmail address used to send and receive form submissions
   - `MAIL_PASSWORD` — Gmail app password

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production bundle |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run format` | Check formatting with Prettier |
| `npm run format:fix` | Format TypeScript files with Prettier |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |

## Project Structure

- `app/[locale]/` — Localized App Router pages (home, projects, project details, contact, privacy, disclaimer)
- `app/robots.ts`, `app/sitemap.ts` — SEO metadata routes
- `components/` — Shared UI and section components (`home/`, `projects/`, `project/`)
- `config/` — App and company metadata (`app.ts`, `company.ts`)
- `lib/` — Project fixtures, data helpers, Server Actions, mail transport, validation schemas, and `i18n/` setup
- `messages/` — Translation dictionaries (`uk.json`, `en.json`)
- `proxy.ts` — `next-intl` locale routing and unknown-path handling
- `public/` — Static assets (images, icons, and `Circe` font files)
