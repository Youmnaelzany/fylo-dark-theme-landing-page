# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a Next.js 15 application using the App Router with TypeScript, Tailwind CSS v4, and Shadcn/ui components. The project appears to be named after a "Fylo Dark Theme Landing Page" but currently contains the default Next.js starter template.

## Development Commands

### Core Commands
- `pnpm dev` - Start development server with Turbopack (fastest)
- `pnpm build` - Create production build
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

### Package Management
- Uses `pnpm` as the package manager (evidenced by pnpm-lock.yaml)
- Install dependencies: `pnpm install`
- Add new dependencies: `pnpm add <package>`
- Add dev dependencies: `pnpm add -D <package>`

### Shadcn/ui Commands
- Add components: `npx shadcn@latest add <component-name>`
- The project is configured with:
  - Style: "new-york"
  - Base color: "neutral" 
  - CSS variables enabled
  - RSC (React Server Components) enabled

## Architecture & Project Structure

### App Router Structure
- `src/app/` - App Router pages and layouts
  - `layout.tsx` - Root layout with Geist font configuration
  - `page.tsx` - Home page component
  - `globals.css` - Global styles with Tailwind v4 configuration

### Component System
- `src/components/` - Reusable components (via Shadcn/ui aliases)
- `src/lib/utils.ts` - Utility functions including `cn()` for class merging
- Uses component aliases defined in `components.json`:
  - `@/components` for components
  - `@/lib` for utilities
  - `@/components/ui` for UI components

### Styling Architecture
- **Tailwind CSS v4**: Uses the new `@import "tailwindcss"` syntax
- **CSS Variables**: Extensive use of CSS custom properties for theming
- **Dark Mode**: Built-in dark mode support with `.dark` class
- **Design System**: Color system using OKLCH color space
- **Animations**: `tw-animate-css` package for animations

### Key Technologies
- **Next.js 15**: Latest version with App Router
- **TypeScript**: Strict mode enabled
- **Turbopack**: For faster development builds
- **React 19**: Latest React version
- **Lucide Icons**: Icon system via `lucide-react`

## Font Configuration

The project uses Geist fonts (Sans and Mono) from Google Fonts:
- `--font-geist-sans` CSS variable for main text
- `--font-geist-mono` CSS variable for monospace text

## Development Notes

### Tailwind v4 Specifics
- Uses the new inline theme configuration in `globals.css`
- Custom variant `@custom-variant dark (&:is(.dark *))` for dark mode
- Extensive CSS variable system for consistent theming

### Import Aliases
- `@/*` resolves to `src/*` (configured in tsconfig.json)
- Additional component-specific aliases in `components.json`

### ESLint Configuration
- Uses flat config format with Next.js presets
- Includes TypeScript support
- Core web vitals and Next.js specific rules enabled

### Build Configuration
- Minimal Next.js config (currently no custom settings)
- Turbopack enabled for development
- PostCSS with Tailwind CSS plugin

## Development Server

The development server runs on `http://localhost:3000` by default. The project uses Turbopack for faster builds during development.
