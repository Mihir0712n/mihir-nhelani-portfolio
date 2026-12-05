# Editorial Developer Portfolio — Next.js, TypeScript & Tailwind CSS

A refined, editorial-style developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed with strict typographic hierarchy, balanced whitespace, hairline grid structure, and centralized content configuration so it can be customized cleanly in minutes.

---

## Key Features

- **Centralized Content Architecture**: All personal details, bio, projects, experience, skills, education, social links, and SEO metadata live in `src/config/portfolio.ts` with full TypeScript types in `src/types/portfolio.ts`.
- **Editorial Design System**:
  - Primary canvas (`#FAFAF8`), secondary surface (`#F1F1ED`), obsidian dark section (`#111111`), primary ink (`#151515`), muted ink (`#777777`), and disciplined electric-blue accent (`#1447E6`).
  - Curated typography pairing **Plus Jakarta Sans**, **Instrument Serif**, and **JetBrains Mono** via `next/font/google`.
- **Interactive Motion & Accessibility**:
  - Framer Motion masked text reveals, scroll-linked parallax, hairline rules, and scroll progress indicator.
  - Global `MotionConfig reducedMotion="user"` support respecting `prefers-reduced-motion`.
  - Semantic HTML landmarks, keyboard focus styles, and skip-to-content navigation.
- **Featured Case Study Layout**:
  - Alternating editorial compositions with `next/image` optimization, single-image project frames, and built-in support for empty/pending media slots (`image: null`).
- **Functional Contact Form & API Route**:
  - Client-side and server-side validation via `POST /api/contact` (`src/app/api/contact/route.ts`), plus optional webhook forwarding via `CONTACT_WEBHOOK_URL`.
- **SEO & Metadata Ready**:
  - Dynamic Open Graph metadata, Twitter cards, JSON-LD `Person` schema, `sitemap.xml`, and `robots.txt`.

---

## Tech Stack & Required Packages

- **Framework**: `next` (`16.5.0`, App Router)
- **UI Library**: `react` (`19.3.1`), `react-dom` (`19.3.1`)
- **Language**: `typescript` (`^5`)
- **Styling**: `tailwindcss` (`4.3.3`), `@tailwindcss/turbopack` (`4.3.3`)
- **Animation**: `framer-motion`
- **Icons**: `lucide-react`

---

## Project Structure

```text
src/
├── app/
│   ├── api/contact/route.ts    # Contact form API route with validation & optional webhook
│   ├── globals.css             # Design tokens, Tailwind v4 theme variables & base styles
│   ├── layout.tsx              # Root layout, Google Fonts, SEO Metadata, JSON-LD & MotionProvider
│   ├── page.tsx                # Main portfolio page assembling all sections
│   ├── robots.ts               # Dynamic robots.txt generation
│   └── sitemap.ts              # Dynamic sitemap.xml generation
├── components/
│   ├── layout/
│   │   ├── Footer.tsx          # Dark editorial footer with back-to-top button
│   │   └── Navbar.tsx          # Sticky navigation with active section indicator & mobile drawer
│   ├── motion/
│   │   ├── MotionProvider.tsx  # Reduced-motion aware Framer Motion provider
│   │   ├── Reveal.tsx          # Masked text reveals, scroll reveals & hairline animations
│   │   └── ScrollProgress.tsx  # Top scroll-progress hairline indicator
│   ├── sections/
│   │   ├── About.tsx           # Editorial about narrative, metadata table & focus pillars
│   │   ├── Contact.tsx         # Direct channels (Email, LinkedIn, WhatsApp) & validated form
│   │   ├── Education.tsx       # Academic background timeline with Ongoing/Completed badges
│   │   ├── Experience.tsx      # Dark timeline section for professional experience
│   │   ├── Hero.tsx            # Availability indicator, display headline, CTAs & profile frame
│   │   ├── Projects.tsx        # Alternating case studies with screenshot or empty preview slot
│   │   └── Skills.tsx          # Categorized technology matrix (Frontend, Backend, Database)
│   └── ui/
│       ├── Container.tsx       # Responsive max-width layout container
│       └── SectionHeader.tsx   # Indexed editorial section header
├── config/
│   └── portfolio.ts            # Single source of truth for all portfolio content
└── types/
    └── portfolio.ts            # TypeScript interfaces for portfolio configuration
```

---

## Installation

1. **Clone or extract the repository**:
   ```bash
   git clone <your-repo-url>
   cd mihir-portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Customization Guide

### 1. Edit Personal Content, Projects, Experience & Skills
Open `src/config/portfolio.ts` and update `portfolioConfig`:

- **`brand` & `seo`**: Update `name`, `monogram`, `role`, `siteUrl`, `title`, `description`, and `keywords`.
- **`hero`**: Update availability status, headline lines, introduction, CTAs, and `profileImage` path.
- **`about`**: Edit `headline`, `leadParagraph`, `paragraphs`, `focusAreas`, and `metaDetails`.
- **`projectsSection.items`**: Add, edit, or reorder project entries. Set `image: null` to render a clean empty media preview slot, or provide `{ src, alt, width, height }` for a screenshot.
- **`experienceSection.items`**: Add or edit work history entries (`company`, `role`, `duration`, `current`, `responsibilities`, `technologies`).
- **`skillsSection.categories`**: Organize skills cleanly by category without progress bars.
- **`educationSection.items`**: Update degrees with `status: "Ongoing" | "Completed"`.
- **`contact` & `socials`**: Update `email`, `phone`, `whatsappUrl`, `linkedinUrl`, and social links.

### 2. Replace Media Assets
Place your images inside `public/images/`:
- Profile portrait: `public/images/profile.jpg`
- Project screenshots: `public/images/projects/<filename>.jpg`

Update the corresponding paths and natural `width` / `height` dimensions in `src/config/portfolio.ts`.

### 3. Customize Theme Colors & Typography
- **Colors**: Edit CSS custom properties in `src/app/globals.css` (`--bg-primary`, `--bg-secondary`, `--bg-dark`, `--text-primary`, `--text-secondary`, `--accent`).
- **Fonts**: Adjust the `next/font/google` imports in `src/app/layout.tsx`.

### 4. Configure Contact Form Forwarding (Optional)
Copy `.env.example` to `.env.local` and optionally set `CONTACT_WEBHOOK_URL` to forward validated contact submissions to your webhook endpoint (e.g., Formspree, Make, Zapier, or a custom backend):

```env
CONTACT_WEBHOOK_URL=https://your-webhook-endpoint.example/contact
```

Without `CONTACT_WEBHOOK_URL`, the form validates inputs cleanly on both client and server and returns a structured confirmation response.

---

## Scripts

```bash
npm run dev      # Start local development server
npm run build    # Create optimized production build
npm run start    # Start production server
npm run lint     # Run ESLint checks
```

---

## Deployment

### Deploy on Vercel (Recommended)
1. Push your customized repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/).
3. Add `CONTACT_WEBHOOK_URL` in Project Environment Variables if using webhook forwarding.
4. Click **Deploy** — Vercel automatically builds and serves the Next.js App Router application.

### Self-Hosting (Node.js)
```bash
npm run build
npm run start
```
