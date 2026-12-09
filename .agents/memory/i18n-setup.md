---
name: i18n setup
description: How multi-language support (EN/ZH) is configured in the ai-agency artifact
---

## Rule
The site uses i18next + react-i18next + i18next-browser-languagedetector. Language is auto-detected from navigator.language and cached in localStorage key `autoploy_lang`. Supported languages: `en` (default fallback) and `zh`.

**Why:** Chinese visitors should auto-see Chinese; everyone else sees English.

**How to apply:**
- Translation files: `artifacts/ai-agency/src/i18n/locales/en.ts` and `zh.ts`
- i18n config: `artifacts/ai-agency/src/i18n/index.ts`
- Language toggle: `src/components/LanguageSwitcher.tsx` (used in Navbar)
- To add a new language: add a locale file, add it to `resources` and `supportedLngs` in index.ts
- For hero-style titles with a styled span inside, use prefix/suffix/highlight translation keys rather than string interpolation — see `home.heroPrefix`, `home.heroHighlight`, `home.heroSuffix`
- Never name a lambda param `t` inside components using `useTranslation()` — it shadows the translation function. Rename to `tag`, `item`, etc.
