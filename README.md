# TourGo 🌿📍

**AI-powered hidden travel discovery platform for India.**

Built with React + Vite + Tailwind CSS + Framer Motion.

---

## Project Structure

```
TourGo/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.jsx          # Reusable button (green/orange/ghost/outline)
│   │   │   ├── SectionTitle.jsx    # Consistent section headings
│   │   │   ├── GemCard.jsx         # Hidden gem card
│   │   │   ├── StayCard.jsx        # Local stay card
│   │   │   └── FoodCard.jsx        # Local food card
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── AIPlanner.jsx
│   │   ├── HiddenGems.jsx
│   │   ├── StayFoodSection.jsx
│   │   ├── TransportSection.jsx
│   │   ├── LocalBusinessSection.jsx
│   │   ├── Testimonials.jsx
│   │   ├── FeedbackSection.jsx
│   │   ├── Footer.jsx
│   │   └── FloatingChatbot.jsx
│   ├── constants/
│   │   ├── colors.js               # All brand colors & gradients
│   │   └── animations.js           # Shared Framer Motion variants
│   ├── data/
│   │   ├── gemsData.js
│   │   ├── staysData.js
│   │   ├── foodData.js
│   │   └── testimonialData.js
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

Opens at **http://localhost:3000**

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build locally

```bash
npm run preview
```

---

## Deployment

### ▶ Vercel (Recommended — 1 minute deploy)

**Option A — Vercel CLI:**

```bash
# Install Vercel CLI globally
npm install -g vercel

# Inside the TourGo folder:
vercel

# For production:
vercel --prod
```

**Option B — GitHub + Vercel Dashboard:**

1. Push your project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Vercel auto-detects Vite — no configuration needed
5. Click **Deploy**

Vercel settings (auto-detected, no manual input needed):
- **Framework:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

---

### ▶ Render

1. Push your project to GitHub
2. Go to [render.com](https://render.com) → **New → Static Site**
3. Connect your GitHub repository
4. Set:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. Click **Create Static Site**

---

### ▶ Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build first
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

Or drag-and-drop the `dist/` folder at [app.netlify.com](https://app.netlify.com).

---

## Customisation Guide

| What to change          | Where to change it                        |
|-------------------------|-------------------------------------------|
| Brand colors            | `src/constants/colors.js`                 |
| Animation variants      | `src/constants/animations.js`             |
| Hidden gems data        | `src/data/gemsData.js`                    |
| Stays data              | `src/data/staysData.js`                   |
| Food data               | `src/data/foodData.js`                    |
| Testimonials            | `src/data/testimonialData.js`             |
| Global CSS / scrollbar  | `src/styles/globals.css`                  |
| Tailwind tokens         | `tailwind.config.js`                      |

---

## Tech Stack

| Tool            | Version  | Purpose                     |
|-----------------|----------|-----------------------------|
| React           | 18.x     | UI framework                |
| Vite            | 5.x      | Build tool & dev server     |
| Tailwind CSS    | 3.x      | Utility-first styling       |
| Framer Motion   | 11.x     | Animations & transitions    |

---

Made with 💚 in Hyderabad, India.
