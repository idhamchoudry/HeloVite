# 💜 HeloVite — React + TypeScript + TailwindCSS

A clean, production-ready **MVP starter** built with **React**, **TypeScript**, **TailwindCSS**, and **Vite**.  
Includes a modern layout, agency-style homepage, reusable sections, and ready-to-deploy setup for **Vercel**.

---

## 🚀 Features

- ⚡ **Vite + React + TypeScript** base project
- 🎨 **TailwindCSS v4+** with PostCSS & Autoprefixer
- 🧩 Organized folder structure (`components`, `pages`, `layouts`, `assets`, `hooks`, etc.)
- 💅 Clean UI using **Vite purple theme**
- 🖥️ Fully responsive layout with:
  - Header + navigation
  - Hero section
  - Services section
  - Work / Portfolio grid (real images)
  - About section
  - Contact section (split gradient layout)
  - Footer
- ✅ Runs locally (`npm run dev`) with zero errors
- 🌐 Ready for **Vercel deployment**

---

## 🧱 Folder Structure

```
my-vite-react-ts-tailwind/
├── public/
├── src/
│   ├── assets/
│   │   ├── hero.jpg
│   │   ├── desk.jpg
│   │   └── work/
│   │       ├── project1.jpg
│   │       ├── project2.jpg
│   │       └── project3.jpg
│   ├── components/
│   ├── layouts/
│   │   └── RootLayout.tsx
│   ├── pages/
│   │   └── Home.tsx
│   ├── hooks/
│   ├── lib/
│   ├── index.css
│   ├── main.tsx
│   └── App.tsx
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── package.json
```

---

## ⚙️ Installation & Setup

### 1️⃣ Create project
```bash
npm create vite@latest my-vite-react-ts-tailwind -- --template react-ts
cd my-vite-react-ts-tailwind
npm install
```

### 2️⃣ Install TailwindCSS
#### Option A (recommended: Tailwind v4 + plugin)
```bash
npm i -D tailwindcss @tailwindcss/vite
```

Then edit **vite.config.ts**:
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

Add to **src/index.css**:
```css
@import "tailwindcss";
@layer base {
  body { @apply text-neutral-800 antialiased; }
}
```

#### Option B (classic: Tailwind v3)
```bash
npm i -D tailwindcss@3 postcss autoprefixer
npx tailwindcss@3 init -p
```

Then update **tailwind.config.js**:
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        purple: {
          500: "#646CFF",
          600: "#535BF2",
          700: "#4349D9",
        },
      },
    },
  },
  plugins: [],
};
```

---

## 🧩 Layout & Components

### Layout (`src/layouts/RootLayout.tsx`)
- Header with logo (`HeloVite`), navigation, and “Let’s Talk” button.
- Footer with light purple border.

### Page (`src/pages/Home.tsx`)
Includes:
1. **Hero section** – bold headline + CTA  
2. **Services** – grid with 4 features  
3. **Work** – portfolio cards with real images  
4. **About** – company intro and stats  
5. **Contact** – elegant purple split layout  
   - Left: gradient info panel  
   - Right: minimalist underline form  

### Global Styles (`src/index.css`)
- Tailwind base imports
- Softer text color with `text-neutral-800`
- Rounded sections and soft transitions

---

## 🧪 Run Locally

```bash
npm run dev
```

Visit:  
👉 http://localhost:5173  

---

## 🏗️ Build & Preview

```bash
npm run build
npm run preview
```

---

## 🌍 Deploy to Vercel

### CLI:
```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```

### Or Dashboard:
- Framework: **Vite**
- Build Command: `vite build`
- Output Directory: `dist`

---

## ✅ Acceptance Checklist

| Requirement | Status |
|--------------|--------|
| Vite + React + TS project | ✅ |
| TailwindCSS & PostCSS setup | ✅ |
| Proper folder structure | ✅ |
| Tailwind working demo (styled UI) | ✅ |
| Header, Hero, Services, Work, About, Contact | ✅ |
| Gradient contact section | ✅ |
| `npm run dev` works cleanly | ✅ |
| Ready for Vercel deployment | ✅ |

---

## 📬 Credits

Built by **HeloVite** — a minimal React + Tailwind starter for creative and agency websites.

> “Clean code, fast dev, beautiful results.”
