# Dineth Sanjula — Premium Developer Portfolio

A production-grade, high-performance portfolio engineered for **Dineth Sanjula** (IT Undergraduate & Software Developer / Project Manager). Built using modern **Next.js (App Router)**, **JavaScript / JSX**, **Tailwind CSS**, and **Framer Motion**, with full mobile responsiveness, dark/light theme switching, smooth scrolling, and dynamic SEO metadata.

---

## ⚡ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, Pure JavaScript / JSX)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + CSS Variables
- **Animations**: [Framer Motion](https://www.framer.com/motion/) (with automatic `prefers-reduced-motion` detection)
- **Typography**: [next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) (Outfit + JetBrains Mono)
- **Image Optimization**: [next/image](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- **Theming**: [next-themes](https://github.com/pacocoursey/next-themes) (Dark-first with instant light mode toggle)
- **Smooth Scroll**: [Lenis](https://github.com/darkroomengineering/lenis)
- **Form & Validation**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Email Delivery**: [Resend](https://resend.com/) API route with honeypot spam protection & fallback
- **SEO & Social**: Automated `sitemap.xml`, `robots.txt`, `opengraph-image`, dynamic app icon, and Schema.org `Person` JSON-LD

---

## 📁 Clean Architecture

```text
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.js         # Contact submission handler with Zod validation & Resend
│   ├── projects/
│   │   └── [slug]/
│   │       └── page.jsx         # Dedicated statically pre-rendered dynamic project pages
│   ├── globals.css              # Tailwind directives, theme variables, glass-card styles
│   ├── icon.jsx                 # Dynamic monogram SVG/PNG favicon generator
│   ├── layout.jsx               # Root layout, fonts, ThemeProvider, Lenis, SEO metadata
│   ├── opengraph-image.jsx      # Dynamic high-resolution OpenGraph social card
│   ├── page.jsx                 # Single-page assembled portfolio
│   ├── robots.js                # Search engine crawler instructions
│   └── sitemap.js               # Auto-generated XML sitemap
├── components/
│   ├── sections/
│   │   ├── Navbar.jsx           # Sticky nav, section spy, theme toggle, mobile drawer
│   │   ├── Hero.jsx             # Animated roles, bio, photo, quick metric cards, CTAs
│   │   ├── TechStack.jsx        # Infinite marquee tech ticker
│   │   ├── About.jsx            # Bento grid profile, leadership story, SLIIT facts
│   │   ├── Skills.jsx           # Categorized skills grid with level filters
│   │   ├── Projects.jsx         # 12 real projects with quick preview modal & links
│   │   ├── Experience.jsx       # Career & education timeline with CV download
│   │   ├── Contact.jsx          # Working validated form with copy-email & WhatsApp
│   │   └── Footer.jsx           # Back-to-top button, navigation, legal
│   ├── CustomCursor.jsx         # Spring magnetic cursor (disabled on mobile/touch)
│   ├── JsonLd.jsx               # Structured SEO Schema.org Person metadata
│   ├── LenisProvider.jsx        # Smooth scroll provider
│   ├── MagneticButton.jsx       # Physics-based interactive button component
│   ├── ProjectModal.jsx         # In-page interactive quick preview dialog
│   ├── ScrollProgress.jsx       # Viewport top reading progress bar
│   ├── ThemeProvider.jsx        # Next-themes wrapper
│   └── ThemeToggle.jsx          # Animated dark/light mode toggle
├── data/
│   └── portfolio.js             # Centralized typed data (Personal, Skills, Projects, Experience)
├── lib/
│   ├── utils.js                 # Tailwind class merging helper (cn)
│   └── validation.js            # Contact form Zod schema & bot honeypot
├── public/
│   ├── profile.jpg              # Real portrait photo
│   └── resume.pdf               # Downloadable CV
├── jsconfig.json                # Path alias mapping (@/*)
├── next.config.mjs              # Image domains and React strict mode configuration
├── tailwind.config.js           # Palette, fonts, animations
└── package.json
```

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have **Node.js 18.18+** or **Node.js 20+** installed.

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm run start
```

### 5. Run Linter
```bash
npm run lint
```

---

## ⚙️ Environment Variables

Create a `.env.local` file in the root directory (refer to `.env.example`):

```bash
# Optional: Resend API Key (https://resend.com)
# If left empty, submissions log locally in development and fall back to FormSubmit.
RESEND_API_KEY=re_your_api_key_here

# Optional: Email address where inquiries are sent
CONTACT_RECIPIENT_EMAIL=dinethsanjula647@gmail.com
```

---

## ✏️ How to Edit Content

All your data lives inside a single file: **[`data/portfolio.js`](file:///c:/Users/DINETH/OneDrive/Desktop/Project/Simple%20Project/My%20site/data/portfolio.js)**.  
You do **not** need to touch any UI components to update your information:

1. **Personal Information**: Edit `personal` (name, tagline, bio, contact details, social links, stats).
2. **Projects**: Add, remove, or modify items in `projects` (title, category, description, tags, GitHub link, live demo URL).
3. **Skills**: Add or adjust items in `skills` (name, category, level, details).
4. **Experience & Education**: Update entries in `experiences` (title, company, period, achievements, tech).
5. **Resume**: Replace `public/resume.pdf` with your latest CV.

---

## 🌐 Deploy to Vercel (Zero Configuration)

1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "Upgrade portfolio to production-grade Next.js App Router"
   git push origin main
   ```
2. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your `Dineth-Portfolio` repository.
4. Next.js will be detected automatically with zero extra configuration.
5. *(Optional)* Add your environment variables (`RESEND_API_KEY`, `CONTACT_RECIPIENT_EMAIL`) under Project Settings -> Environment Variables.
6. Click **Deploy**!
