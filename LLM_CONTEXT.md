# Project Context for LLMs

This document provides context, architectural guidelines, and rules for Large Language Models (LLMs) assisting with this codebase.

## 1. Project Overview
This is a modern, bilingual (English & Spanish) personal portfolio web application. It uses a single-page scrolling layout where sections (Hero, About, Experience, Projects, etc.) are dynamically populated based on the selected language.

## 2. Technology Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Internationalization (i18n)**: `next-intl`
- **Analytics**: Vercel Analytics & Speed Insights
- **Contact Form**: Formspree

## 3. Directory Structure
- `/app`: Next.js App Router.
  - `/app/page.tsx`: Root path. Renders a `<LanguageGate>` to force language selection before entering.
  - `/app/[locale]/page.tsx`: The main portfolio layout where all sections are rendered.
- `/components`: Reusable React components.
  - `/components/sections/`: Individual portfolio sections (`Hero.tsx`, `Experience.tsx`, `Projects.tsx`, etc.).
  - UI components: `LanguageGate.tsx` (the initial modal), `CursorGlow.tsx` (mouse tracking effect), `ProjectModal.tsx`.
- `/content`: **CRITICAL DATA SOURCE**. Contains `en.ts` and `es.ts`. These files export objects containing all the heavy text content for the portfolio (About text, Job Experience arrays, Project details, Education, Skills).
- `/i18n`: Contains `en.json` and `es.json` for small, generic UI strings (e.g., section headings, "Read More" buttons) handled by `next-intl`.

## 4. Key Architectural Concepts & Workflows

### Internationalization (i18n)
- **Routing**: The app uses locale routing (`/en` or `/es`).
- **Data Flow**: When a locale page loads (`app/[locale]/page.tsx`), it reads the locale parameter and imports the corresponding content object from `/content/en.ts` or `/content/es.ts`. It then passes this data down to the section components as props.
- **Adding Content**: To add a new job experience, project, or skill, **DO NOT** edit the React components directly. Instead, add the entry to both `/content/en.ts` and `/content/es.ts` to keep both languages in sync.
- **UI Strings**: For static UI text within components, use `const t = useTranslations('namespace');` from `next-intl` and update the JSON files in `/i18n`.

### Styling and Aesthetics
- **Tailwind CSS**: Used for all styling.
- **Design System**: The project uses a dark, "premium" aesthetic. 
  - Look for "glassmorphism" effects implemented via `.glass` utility classes or Tailwind classes (`bg-white/10 backdrop-blur-md`).
  - There is a topographical background pattern (`bg-topo.svg`) and a global `CursorGlow.tsx` component that tracks the pointer.
- **Animations**: Use `framer-motion` for complex transitions, entrance animations, and micro-interactions (like hover effects on buttons or cards).

## 5. Rules for AI Assistants
1. **Always Update Both Locales**: If you are asked to add a new project, experience, or update a text block, you MUST update both `/content/en.ts` and `/content/es.ts`. If the user does not provide the translation, translate it appropriately.
2. **Respect Data/UI Separation**: Do not hardcode text strings into the `.tsx` components in `/components/sections`. Heavy content belongs in `/content`, and UI strings belong in `/i18n`.
3. **Maintain Aesthetics**: When creating new UI elements, ensure they match the existing sleek, dark, animated design. Use `framer-motion` for entrances and hover states.
4. **Use TypeScript**: Ensure proper typing when modifying data structures in `/content` and passing props to components.
