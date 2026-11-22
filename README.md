# Keshika K S — Freelance Web Developer Portfolio

A high-performance, dark-first freelance portfolio website for **Keshika K S**, a 2nd-year Information Technology student at Kongu Engineering College starting her freelance web development practice.

Built with **React 19**, **Vite**, **TypeScript**, and **Tailwind CSS**.

---

## ⚡ Live URL & Positioning

- **Live URL:** [https://keshikaks.github.io](https://keshikaks.github.io)
- **Positioning:** Modern, high-performance website developer for small businesses, startups, and creators.
- **Honest Student Value:** Leads with verified software builds, fast communication, clean code, and zero corporate bloat. No fabricated testimonials, fake metrics, or exaggerated years of experience.

---

## 🛠️ Tech Stack & Design System

- **Framework:** Vite + React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Typography:**
  - Headings: `Archivo`
  - Body: `Instrument Sans`
  - Code & Monospace: `Geist Mono`
- **Color Palette (Strict):**
  - **Midnight Black:** `#05070A` (canvas)
  - **Frost White:** `#F2F6FA` (primary text & light alternating bands)
  - **Neon Lime:** `#B6FF00` (scarce accent only: solid block highlights, hover fills, CTAs)

---

## 📁 Content Architecture (Single File Editing)

All site copy, personal bio, contact details, services, projects, and process steps live in **one single typed data file**:

👉 `src/data/content.ts`

To update project links, change email address, or add new services, simply edit `src/data/content.ts` without touching React components.

---

## 🚀 Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/keshikaks/keshikaks.github.io.git
   cd keshikaks.github.io
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start local dev server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build locally:**
   ```bash
   npm run preview
   ```

---

## 🚢 Automated GitHub Pages Deployment

A GitHub Actions workflow is pre-configured at `.github/workflows/deploy.yml`.

To deploy:
1. Push your changes to `main` (or `master`):
   ```bash
   git add .
   git commit -m "Update portfolio site"
   git push origin main
   ```
2. In your GitHub repository:
   - Go to **Settings** > **Pages**.
   - Under **Build and deployment** > **Source**, choose **GitHub Actions**.
3. Every commit pushed to `main` will automatically build and publish to `https://keshikaks.github.io`.

---

## 📝 Contact & Placeholders

- **Email:** `keshika0608@gmail.com`
- **Phone:** `+91 87543 81340` (WhatsApp direct integration included)
- **Formspree:** Set `formspreeEndpoint` in `src/data/content.ts` to your Formspree form ID to receive messages directly (or rely on the built-in `mailto:` direct email client fallback).
- **Resume PDF:** Optional path to a PDF file in `public/` (e.g. `/resume.pdf`).
- **Profile Photo:** Currently using a sleek architectural `KS` initials avatar plate. Add a photo file to `public/` if desired.
