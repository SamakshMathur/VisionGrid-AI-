# Copilot Instructions for visiongrid-ai

## Project Overview
- **Type:** Vite + React (TypeScript) AI analytics dashboard
- **Key Features:** Multi-language support, user roles, workspace management, AI-driven insights, voice synthesis, and data visualization
- **Major Directories:**
  - `components/`: UI modules (modals, dashboards, widgets, onboarding, etc.)
  - `contexts/`: App-wide state (security, language, user/workspace, permissions)
  - `services/`: AI integration (Gemini API, speech synthesis, code interpretation)
  - `utils/`: Data utilities (EDA, industry detection, downsampling)
  - `data/`: Static data for academy, blog, docs, benchmarks
  - `hooks/`: Custom React hooks
  - `i18n/`: Translation keys

## Architecture & Patterns
- **Context Providers:** Use `SecurityProvider` and `LanguageProvider` for authentication, permissions, and i18n. Access via React context hooks.
- **AI Integration:** All AI/LLM calls are routed through `services/geminiService.ts`. Use provided personalities and prompt templates for consistent outputs.
- **Data Flow:** Data and user state are persisted in `localStorage` (see `SecurityContext`). Most business logic is in context providers and service modules.
- **Component Structure:** Prefer modular, single-responsibility components. Use the `components/` folder as reference for UI patterns.
- **Type Safety:** All shared types are in `types.ts`. Always import types from here for cross-module consistency.

## Developer Workflows
- **Start Dev Server:** `npm run dev` (default port 3000)
- **Build:** `npm run build`
- **Preview:** `npm run preview`
- **API Keys:** Set `GEMINI_API_KEY` in `.env.local` for AI features
- **No built-in tests** (as of Jan 2026)

## Conventions & Tips
- **Language Support:** Use `useTranslation()` and `LanguageContext` for all user-facing text. RTL support for Arabic.
- **Security:** Use `SecurityContext` for all user/session/role logic. Check permissions with `checkPermission()`.
- **AI Personalities:** Use `CopilotPersonality` types and prompt templates in `geminiService.ts` for consistent agent behavior.
- **Data Utilities:** Use helpers in `utils/dataUtils.ts` for EDA, industry detection, and downsampling.
- **Charting:** Use `recharts` for all visualizations.
- **External APIs:** All AI/LLM calls use Gemini via `@google/genai`.

## Examples
- See `components/` for UI/UX patterns (modals, dashboards, planners)
- See `contexts/SecurityContext.tsx` for user/session/role logic
- See `services/geminiService.ts` for AI integration and prompt engineering
- See `utils/dataUtils.ts` for EDA and data handling

---
For questions about project-specific patterns, check the referenced files above or ask for clarification.
