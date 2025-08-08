## Luxe Home Furniture

Beautiful, responsive furniture storefront built with modern React tooling. Browse curated collections, view product details with smooth interactions, and manage your cart with a clean, elegant UI.

<div align="center">

[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=061A2A)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Components-000000)](https://ui.shadcn.com)
[![Radix UI](https://img.shields.io/badge/Radix%20UI-Primitives-161618)](https://www.radix-ui.com)
[![TanStack Query](https://img.shields.io/badge/TanStack%20Query-5-FF4154)](https://tanstack.com/query/latest)

</div>

![Banner](./public/background/background.png)

### Highlights
- **Modern stack**: React + TypeScript + Vite for fast DX and builds
- **Pixel-perfect UI**: Tailwind CSS with shadcn/ui and Radix primitives
- **Interactive UX**: Animations via Tailwind animate keyframes and Framer Motion-ready setup
- **Cart system**: Context + reducer (add, remove, update quantity, total)
- **Client routing**: React Router with nested layout and 404 support
- **Toasts & tooltips**: `sonner` and Radix-based components
- **Alias imports**: `@` → `./src` for clean imports
- **Dark mode ready**: Class-based dark mode configuration in Tailwind

### Demo
- Local development instructions below. You can easily deploy to Vercel/Netlify (see Deployment).

---

## Tech Stack

- **Framework**: React 18, TypeScript
- **Build tool**: Vite 5 (`@vitejs/plugin-react-swc`)
- **Styling**: Tailwind CSS 3, `tailwindcss-animate`, custom theme tokens
- **UI components**: shadcn/ui (Radix UI under the hood), Lucide Icons, Tabler Icons
- **Routing**: React Router 6
- **State & data**: TanStack Query 5 (provider already configured), React Context + `useReducer` for cart
- **UX utilities**: `sonner` toasts, Embla carousel, Framer Motion (available), date-fns
- **Validation & forms**: Zod, React Hook Form (available for future forms)
- **Linting**: ESLint 9 + TypeScript ESLint

## Features

- **Home page sections**: hero, collections, featured products, about, features with hover effects, testimonials, CTA, footer
- **Product detail experience**: rating, features list, price with compare-at, quantity stepper, add to cart
- **Shopping cart**: list, quantity update, remove item, computed totals, order summary
- **Responsive**: mobile-first layout with utility classes
- **Animations**: fade-in, slide-up, scale-in, marquee keyframes in Tailwind config

## Project Structure

```txt
luxe-home furniture/
├─ public/
│  └─ background/
├─ src/
│  ├─ components/                 # Page sections and UI wrappers
│  │  └─ ui/                      # shadcn/ui components
│  ├─ contexts/
│  │  └─ CartContext.tsx          # Cart reducer and hooks
│  ├─ pages/                      # Route-level pages
│  ├─ lib/                        # Utilities
│  ├─ assets/                     # Images
│  ├─ main.tsx                    # Router setup
│  └─ App.tsx                     # Global providers and layout
└─ vite.config.ts                 # Vite + @ alias
```

### Core Routes

- `/` → Home
- `/product/:id` → Product page (example product)
- `/product-details` → Route for product state via `useLocation`
- `/cart` → Cart page
- `*` → Not Found

## Getting Started

### Prerequisites
- Node.js 18+ recommended
- npm (or pnpm/yarn if you prefer)

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open `http://localhost:8080` (port is set in `vite.config.ts`).

### Build
```bash
npm run build       # production build
npm run build:dev   # development-mode build
```

### Preview
```bash
npm run preview
```

### Lint
```bash
npm run lint
```

## Configuration Notes

- **Path alias**: `@` → `./src` is configured in `vite.config.ts`.
- **Tailwind**: Custom colors, fonts, container, radius, keyframes in `tailwind.config.ts`.
- **Dark mode**: Class-based (`darkMode: ["class"]`), ready to integrate a theme toggle.

## Cart Architecture

- The cart is implemented with a reducer and context in `src/contexts/CartContext.tsx`:
  - Actions: `ADD_TO_CART`, `REMOVE_FROM_CART`, `UPDATE_QUANTITY`, `CLEAR_CART`
  - Derived state: `total`, `getItemCount()`
  - Hook: `useCart()` for component-level access

## Deployment

### Vercel
1. Push to GitHub
2. Import the repository in Vercel
3. Framework preset: Vite
4. Build command: `npm run build` | Output: `dist`

### Netlify
1. Push to GitHub
2. New site from Git > select repo
3. Build command: `npm run build` | Publish directory: `dist`

## Scripts

- `dev`: run local dev server
- `build`: production build
- `build:dev`: development-mode build
- `preview`: preview built app
- `lint`: run ESLint

## Acknowledgements

- [shadcn/ui](https://ui.shadcn.com)
- [Radix UI](https://www.radix-ui.com)
- [Tailwind CSS](https://tailwindcss.com)
- [TanStack Query](https://tanstack.com/query/latest)
- [Lucide Icons](https://lucide.dev) and [Tabler Icons](https://tabler.io/icons)
- [Embla Carousel](https://www.embla-carousel.com)

## License

This project currently has no explicit license. Consider adding one (e.g., MIT) to clarify usage terms.

