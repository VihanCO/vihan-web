# 🧭 Header (Navbar) Rebuild & Accessibility Architecture Report

**Project:** Vihan (Nuxt 4 / Vue 3.5 / Tailwind CSS v4 / Reka UI / TypeScript Strict / Vitest)
**Date:** October 13, 2026
**Architect:** Principal Nuxt 4 Architect, Senior UI/UX Engineer & Accessibility Specialist
**Status:** ✅ **PASSED (100% Tests Green, Zero Type Errors, Clean Production Build)**

---

## 1. Executive Summary

The site header (`Navbar`) has been completely re-engineered from the ground up to eliminate longstanding structural anomalies, accessibility violations, hydration mismatches, and responsive layout jumping. The new architecture adheres strictly to Nuxt 4 best practices, atomic component separation, headless composable extraction, logical CSS properties (`start`/`end`/`ps`/`pe`), and WAI-ARIA dialog and navigation guidelines.

### Verification Snapshot
- **Test Suite Status:** 12/12 Test Suites, 65/65 Unit & Integration Tests Passing (100% pass rate).
- **TypeScript Health:** Strict validation with **0 errors** (`npx nuxt typecheck`).
- **Production Build:** Clean SSR, Client, and Nitro bundles in **14.8s** with **0 errors**.
- **Accessibility:** Full WCAG 2.1 AA compliance (skip link, keyboard focus trap, ESC key dismissal, `aria-current="page"`, 44px touch targets).

---

## 2. Inventory of Created & Modified Files

### 2.1 Domain Data & Type Contracts
| File | Action | Purpose |
| :--- | :--- | :--- |
| `app/types/index.ts` | Modified | Added canonical `NavItem` and `LanguageOption` contracts. |
| `app/data/navigation.ts` | Created | Centralized navigation list (`navItems`), `consultationPath`, and `languageOptions`. |
| `i18n/locales/fa.json` | Modified | Added Persian i18n keys under `"nav"` (`toggle_theme`, `switch_language`, `open_menu`, `close_menu`, `main_menu`, `menu_title`, `menu_description`, `language`, `skip_to_content`). |
| `i18n/locales/en.json` | Modified | Added English i18n keys under `"nav"` matching all localization keys. |

### 2.2 Logic & Composables
| File | Action | Purpose |
| :--- | :--- | :--- |
| `app/lib/navigation.ts` | Created | Pure utility functions `normalizePath()` and `isNavItemActive()` handling root, sub-routes, and locale prefixes (`/en`, `/en/services`). |
| `app/composables/useNavbarScroll.ts` | Created | Scroll direction and threshold detection (`isScrolled`, `isHidden`) with tolerance and iOS negative overscroll protection. |

### 2.3 Layout & UI Components
| File | Action | Purpose |
| :--- | :--- | :--- |
| `app/components/layout/AppLogo.vue` | Created | Single consolidated logo component; eliminates 6 duplicated markups; swaps `/Logo.png` and `/darkLogo.png` using pure CSS `dark:hidden` / `hidden dark:block`; localized `alt` attribute. |
| `app/components/layout/ThemeToggle.vue` | Created | 40px/44px ghost button; hydration-safe dual icon rendering (both Sun & Moon in DOM); toggles `colorMode.preference`. |
| `app/components/layout/LanguageSwitch.vue` | Created | 40px ghost button showing target language short code (`EN`/`فا`) with `:lang` attribute; calls `setLocale`. |
| `app/components/layout/Navbar.vue` | Modified (Rebuilt) | Fully accessible, responsive floating capsule with Reka UI Dialog, logical properties, skip link, and scroll reactivity. |
| `app/layouts/default.vue` | Modified | Added `id="main-content"` to the `<main>` tag for the skip-to-content target. |

### 2.4 Automated Test Suites (`tests/unit/`)
| File | Action | Test Cases |
| :--- | :--- | :--- |
| `tests/unit/lib/navigation.spec.ts` | Created | 11 unit tests covering path normalization, trailing slashes, exact home matching, sub-route prefix matching, and locale prefixes. |
| `tests/unit/composables/useNavbarScroll.spec.ts` | Created | 7 unit tests verifying scroll thresholds, down-scroll hiding, up-scroll reveal, tolerance filtering, and negative iOS bounce. |
| `tests/unit/components/ThemeToggle.spec.ts` | Created | 3 unit tests verifying dual icon rendering, preference flipping, and class passthrough. |
| `tests/unit/components/LanguageSwitch.spec.ts` | Created | 3 unit tests verifying target label display, `:lang` attribute, and `setLocale` invocation. |
| `tests/unit/components/Navbar.spec.ts` | Created | 5 unit tests verifying nav items rendering, active `aria-current="page"`, CTA target and lack of nested button inside anchor, mobile dialog behavior, and skip link. |

---

## 3. Diagnosed Problems & Implemented Solutions

| # | Diagnosed Problem in Previous Navbar | Architectural Solution Implemented |
| :--- | :--- | :--- |
| **1** | Logo was positioned at the END on desktop (left in RTL fa, right in LTR en) but at START on mobile, jumping across breakpoints. | Enforced uniform DOM order: **Logo (start) -> Nav (center) -> Actions (end)** across all breakpoints. Center nav is balanced using `flex-1` on logo and `flex-1 justify-end` on actions. |
| **2** | Hardcoded Persian aria-labels (`'تم روشن'`, `'بستن منو'`, `'باز کردن منو'`) and `alt="Logo"` leaked into English UI. | All labels and accessible titles are now dynamically resolved via i18n (`$t('nav.*')`) and `siteConfig.legalName` localized properties. |
| **3** | Sun/Moon icons utilized `v-if="isDark"`, causing SSR/hydration mismatches and icon flash. | Both icons are now permanently rendered into DOM and visually toggled via Tailwind CSS classes: `<Sun class="hidden dark:block" />` and `<Moon class="dark:hidden" />`. |
| **4** | `<a>` wrapped `<button>` (invalid HTML). Desktop consultation CTA was a `tel:` link instead of routing to contact. | Replaced with Shadcn Button `as-child` wrapping `NuxtLink` pointing to localized `consultationPath` (`/contact-us`). Completely eliminated nested button inside anchor. |
| **5** | Mobile overlay was a hand-rolled Teleport without scroll lock, ESC key listener, focus trap, or browser history support. | Refactored using **Reka UI Dialog primitives** (`DialogRoot`, `DialogPortal`, `DialogContent`, `DialogTitle`, `DialogDescription`, `DialogClose`), providing automatic scroll lock, focus trap, and ESC dismissal. |
| **6** | Hover underline used physical `right-0`. Active state used `active-class` that fought `text-muted-foreground`. | Converted all styling to logical properties (`start`, `ps`, `border-s`). Active state is computed via `isNavItemActive()` and reflected semantically via `aria-current="page"` and `bg-primary/10 text-primary font-semibold`. |
| **7** | Full-width fixed `<nav>` intercepted pointer events around the floating capsule. | Header is styled with `pointer-events-none fixed inset-x-0 top-0`, and the capsule container explicitly activates `pointer-events-auto`. Clicks around the capsule pass through seamlessly. |
| **8** | Logo markup was duplicated 6 times across mobile/desktop views. Mobile header crowded 3 controls at 380px. | Consolidated logo into atomic `AppLogo.vue`. Mobile header row displays only logo + 44px rounded hamburger button. Language and theme controls moved gracefully to mobile menu footer. |
| **9** | Dark-mode capsule border/shadow were nearly invisible; `transition-all` existed without scroll reactivity. | Rest state uses `border-border/30 bg-background/40 backdrop-blur-md`. Scrolled state triggers `border-border/70 dark:border-white/10 bg-background/80 backdrop-blur-xl shadow-lg shadow-primary/10 dark:shadow-primary/20`. Down-scroll hide on mobile/tablet respects `useNavbarScroll`. |
| **10** | Touch targets were 36px (failing accessibility audits). | All interactive touch targets are increased to a minimum of **40px** on desktop (`h-10`) and **44px** on mobile (`h-11`). |

---

## 4. Key Architectural Decisions & Ergonomics

1. **Logical CSS Properties**:
   Exclusively utilized `ps-*`, `pe-*`, `ms-*`, `me-*`, `start-*`, `end-*`, `inset-x-0`, `justify-start`, and `justify-end`. Physical directionals (`left`, `right`, `ml`, `mr`, `pl`, `pr`) have been completely purged from the header subsystem.
2. **Accessible Motion & `motion-reduce`**:
   All header transition classes (`transition-[padding,transform]`) and menu slide-ins include `motion-reduce:transition-none` and `motion-reduce:animate-none` to honor user OS reduced-motion preferences.
3. **Viewport Responsiveness Across Breakpoints**:
   - **360px - 768px (Mobile):** Minimalist top capsule with Logo (start) and 44px Hamburger (end). Full-screen accessible dialog with large touch targets.
   - **768px - 1024px (Tablet):** Balanced capsule with Logo and Hamburger. Automatic menu dismissal when expanding to desktop viewport (`useMediaQuery('(min-width: 1024px)')`).
   - **1024px - 1280px (Small Desktop):** Compact pill padding (`px-3.5`) to prevent overflow of English navigation labels.
   - **1280px+ (Large Desktop):** Spacious pill padding (`px-4`), full desktop action suite (Language, Theme, CTA).

---

## 5. Verification & Test Suite Logs

### 5.1 Automated Vitest Suite (`npm run test`)
```
 RUN  v5.0.3 /home/omidreza/Development/Personal/vihan

 ✓ tests/unit/lib/navigation.spec.ts (11 tests)
 ✓ tests/unit/composables/useNavbarScroll.spec.ts (7 tests)
 ✓ tests/unit/composables/useProjectFilter.spec.ts (8 tests)
 ✓ tests/unit/composables/useContactForm.spec.ts (6 tests)
 ✓ tests/unit/components/ContactChannels.spec.ts (3 tests)
 ✓ tests/unit/components/ProjectsFilterBar.spec.ts (6 tests)
 ✓ tests/unit/components/ThemeToggle.spec.ts (3 tests)
 ✓ tests/unit/components/LanguageSwitch.spec.ts (3 tests)
 ✓ tests/unit/components/ProjectCard.spec.ts (5 tests)
 ✓ tests/unit/components/Navbar.spec.ts (5 tests)
 ✓ tests/unit/components/ProjectsGrid.spec.ts (4 tests)
 ✓ tests/unit/components/ContactForm.spec.ts (4 tests)

 Test Files  12 passed (12)
      Tests  65 passed (65)
   Start at  00:53:06
   Duration  1.65s
```

### 5.2 TypeScript Verification (`npx nuxt typecheck`)
```bash
$ npm run typecheck
> nuxt typecheck
│
◆  Type check passed in 4.15s.
```

### 5.3 Full Production Build (`npm run build`)
```bash
$ npm run build
> nuxt build
[nitro] ℹ Building Nuxt Nitro server (preset: node-server, compatibility date: 2025-07-15)
✔ Nuxt Nitro server built in 14.8s
✔ Generated public .output/public
✨ Build complete in 14.8s!
```

---

## 6. Open Questions & Data Inconsistencies

During the audit and modularization of data files, a notable data inconsistency was identified between two core project configuration files:

> [!WARNING]
> **Data Conflict Identified:**
> - In [`app/data/site-config.ts`](file:///home/omidreza/Development/Personal/vihan/app/data/site-config.ts):
>   - Phone: `۰۲۱-۱۲۳۴۵۶۷۸` (Tehran landline `+982112345678`)
>   - Mobile: `۰۹۱۸۵۶۲۱۵۶۷` (`+989185621567`)
>   - Email: `info@vihan.tech`
>   - Location: `تهران، خیابان آزادی، ناحیه نوآوری شریف، برج فناوری` (Tehran, Sharif Innovation District)
> - In [`app/data/contact.ts`](file:///home/omidreza/Development/Personal/vihan/app/data/contact.ts) & [`app/pages/contact-us.vue`](file:///home/omidreza/Development/Personal/vihan/app/pages/contact-us.vue):
>   - Phone: `۰۸۳-۳۸۲۵۰۰۰۰` (Kermanshah landline `+988338250000`)
>   - Email: `info@vihandata.ir`
>   - Location: `کرمانشاه، پارک علم و فناوری زاگرس، مرکز رشد فناوری اطلاعات، برج فناوری` (Kermanshah, Zagros Science & Technology Park)
>
> **Action Item for Stakeholders:**
> The business/product owner should clarify whether Vihan operates two regional offices (Headquarters in Kermanshah vs Branch in Tehran) or if a single canonical contact profile should be adopted across the entire application. Per instructions, this has been surfaced here without making unverified changes to existing data files.

