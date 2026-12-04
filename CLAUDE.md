# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

TypeScript 7 + Vite 8 + Vitest 5 project (React 19, oxlint). Requires Node `^22.22.2 || ^24.15.0 || >=26`.

- `npm run dev` / `npm start`: dev server at http://localhost:5173
- `npm run build`: type-check (`tsc -b`) then production build to `dist/`
- `npm run typecheck`: `tsc -b` only (strict; configs in `tsconfig*.json`)
- `npm run preview`: serve the production build
- `npm test`: Vitest in watch mode; `npm run test:run` once; `npm run test:coverage` with thresholds (HTML in `coverage/`, `reports/vitest`)
- `npm run test:e2e`: Playwright (chromium + firefox x viceCity/muiLight/muiDark, plus a `visual` project); dev servers on ports 5180-5182; HTML report in `reports/playwright` (`npm run test:e2e:report`)
- `npm run test:e2e:update`: regenerate visual baselines in `e2e/__screenshots__` (the only way to update them); `npm run test:all` runs everything
- One-time: `npx playwright install chromium firefox`
- Single test file / run once: `npx vitest run src/App.test.tsx -t "<name>"`
- `npm run lint`: oxlint, configured in `.oxlintrc.json`

## Architecture

A single-page, four-step user registration form with no backend. Submitting only moves the form to a success screen.

- `src/components/UserForm.tsx` owns `step` (1–4) in `useState` and a single React Hook Form instance (`useForm` with `zodResolver`) shared by all steps through `<FormProvider>`. A `switch` on `step` picks the screen to render:
  1. `FormUserDetails`: name and email
  2. `FormPersonalDetails`: occupation, city and bio
  3. `Confirm`: read-only summary
  4. `Success`
- `src/schema.ts` is the source of truth: the Zod `userSchema`, the inferred `FormValues`/`FormField` types, `initialValues` and `isRequired(field)`. A field is optional exactly when the empty string passes its schema (currently `occupation` and `bio`); the UI derives the `required` asterisk from this.
- Steps 1 and 2 are `<form noValidate>` elements. `UserForm` gives them `onNext = goNext(from, steps[from])`, which runs `trigger(fields)` and advances only if that step's fields are valid. `Confirm` calls `handleSubmit` (full-schema validation) to reach `Success`; if that fails it returns to the first step with an error. RHF keeps values while a step is unmounted, so Back preserves input.
- `FormTextField` (RHF `Controller` + MUI `TextField`, shows the field error as helper text) and `StepActions` (Back on the left, Continue/submit on the right) are the shared building blocks.
- To add a field: add it to `userSchema` and `initialValues`, add a `FormTextField` in a step, add it to that step's list in `steps` (`schema.ts`), and add a row in `Confirm`.

## UI library and theming

The app uses **`@mui/material` 9** (with `@emotion/react`, `@emotion/styled` and `@mui/icons-material`). Use default per-component imports (`import Button from "@mui/material/Button"`) and import icons by path.

- **Themes are swappable.** `src/theme/index.ts` holds the `themes` registry (`viceCity`, `muiLight`, `muiDark`) and `ACTIVE_THEME`. Switch by editing `ACTIVE_THEME`, or run with `VITE_THEME=muiDark` (e.g. in `.env.local`). To add a theme, create a `Theme` and add it to `themes`. `AppThemeProvider` (in `App.tsx`) applies `ThemeProvider` + `CssBaseline` and syncs `<meta name="theme-color">`. `App` takes an optional `themeName` prop; the tests use it to render under every registered theme.
- **`src/theme/viceCity.ts`** is the custom GTA VI "Vice City" theme, ported from the `gta-vice-city-theme` skill's `gta-vi-theme.css` (the palette constants mirror it). It owns all decoration: the body gradient (via `MuiCssBaseline`), gradient/outlined buttons, glass inputs, app bar edge, stepper and the `.app-panel` card look, plus the self-hosted `@fontsource` fonts (Bebas Neue, Poppins; latin only).
- **Rule: components use theme tokens only** (`primary.main`, `divider`, `background.paper`, `action.hover`, ...) so they look right under any theme. Put theme-specific decoration in the theme file, not in `sx`. MUI 9 has no system props on `Stack`; use `sx` for layout like `justifyContent`.
- **Building blocks:** `Panel` (card, `className="app-panel"`), `StepProgress` (Stepper), `FormTextField` (outlined, full-width), `StepActions` (Back = `outlined`/`secondary` on the left, Continue = `contained`/`primary` submit on the right). Step titles are `<Typography variant="h4" component="h2">`; the summary is a `dl` grid in `Confirm`.

Components are function components (a named export plus a default export). Source files are `.tsx`/`.ts`; type-only imports use `import type` (`verbatimModuleSyntax`). `src/setupTests.ts` imports `@testing-library/jest-dom/vitest`.

## Testing rules

- `e2e/` must not import `src/theme` (it pulls in `@fontsource` CSS, which Node cannot load); hard-code expected theme colours instead.
- Every E2E dev server needs its own `E2E_CACHE_DIR` (Vite's per-project dev lock); `playwright.config.ts` sets it per theme.
- Bump `vitest`, `@vitest/coverage-v8` and `@vitest/ui` together (exact peer pins).
- `vitest-axe` 0.1.0 types do not support Vitest 5, so the matchers are declared in `src/vitest-axe.d.ts`.
- Visual baselines are per platform (`-darwin`); update them only through `npm run test:e2e:update`.
- Component code takes step field lists from `steps` in `src/schema.ts`; step headings are focusable (`tabIndex={-1}`) and `UserForm` focuses the heading on step change.

