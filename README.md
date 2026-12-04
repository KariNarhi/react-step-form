# React Step Form

A multi-step user registration form built with React, React Hook Form, Zod and Material UI.

## Features

- Four steps: user details, personal details, confirmation and a success screen
- Back and forward navigation between steps, with entered values kept
- A read-only summary of all entries before submitting
- No backend and no persistence: confirming only shows the success screen, and a page reload clears everything
- A modern GTA VI "Vice City" look (glass card, gradient buttons, step progress indicator), with the theme swappable in one line
- Keyboard friendly: Enter submits a step, the first invalid field gets focus, and focus moves to the new step heading on every step change
- Browser autofill hints on the fields (`type="email"` and `autocomplete` values)
- Validation on each step: first name, last name, email and city are required, the email must be a valid address, and occupation and bio are optional. Errors show under the field and the step won't advance until it is valid. If the final check fails, the app returns to the step with the error
- Accessible: the screens pass axe WCAG 2.0 to 2.2 A/AA checks under all three themes

## Tech stack

- [React](https://react.dev) 19
- [Material UI](https://mui.com/material-ui/) (`@mui/material`) 9, with [Emotion](https://emotion.sh)
- [MUI icons](https://mui.com/material-ui/material-icons/), and self-hosted [Fontsource](https://fontsource.org) fonts (Bebas Neue, Poppins)
- [React Hook Form](https://react-hook-form.com) 7 with [Zod](https://zod.dev) 4 for validation
- [Vite](https://vite.dev) 8
- [Vitest](https://vitest.dev) 5, [Testing Library](https://testing-library.com), jsdom and [vitest-axe](https://github.com/chaance/vitest-axe)
- [Playwright](https://playwright.dev) 1.65 with [axe-core](https://github.com/dequelabs/axe-core) for end-to-end, accessibility and visual tests
- [TypeScript](https://www.typescriptlang.org) 7
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting

## Theming

The app ships with three themes in `src/theme/index.ts`: `viceCity` (custom, GTA VI-inspired, the default), `muiLight` and `muiDark` (MUI's built-in default theme). To switch, change `ACTIVE_THEME` there, or set the environment variable for a single run:

```bash
VITE_THEME=muiDark npm run dev
```

To add your own, create a MUI `Theme` and add it to the `themes` object.

## Getting started

Requires Node `^22.22.2 || ^24.15.0 || >=26`.

```bash
npm install
npm run dev
```

The app runs at http://localhost:5173.

To run the end-to-end tests, install the browsers once with `npx playwright install chromium firefox` (see [Testing](#testing)).

## Scripts

| Script                    | Description                                           |
| ------------------------- | ----------------------------------------------------- |
| `npm run dev`             | Start the Vite dev server                             |
| `npm start`               | Alias for `npm run dev`                               |
| `npm run build`           | Type-check, then build to `dist/`                     |
| `npm run preview`         | Serve the production build                            |
| `npm test`                | Run Vitest in watch mode                              |
| `npm run typecheck`       | Type-check with `tsc -b`                              |
| `npm run lint`            | Lint the project with oxlint                          |
| `npm run test:run`        | Run the unit/component tests once                     |
| `npm run test:coverage`   | Unit/component tests with v8 coverage and thresholds  |
| `npm run test:report`     | Serve the Vitest HTML report (`reports/vitest`)       |
| `npm run test:e2e`        | Run all Playwright projects                           |
| `npm run test:e2e:update` | Regenerate the visual baselines (visual project only) |
| `npm run test:e2e:report` | Open the Playwright HTML report                       |
| `npm run test:all`        | Lint, type-check, coverage, then E2E                  |

## Project structure

```
index.html                         Vite entry HTML
vite.config.ts                     Vite and Vitest config
tsconfig*.json                     TypeScript config (app, node and e2e)
playwright.config.ts               Playwright config (projects, dev servers)
e2e/                               Playwright specs, fixtures.ts and __screenshots__/ (visual baselines)
.oxlintrc.json                     oxlint config
public/                            Static assets (favicon, logos, manifest)
src/
  main.tsx                         App entry point
  App.tsx                          Root component (app bar, theme provider)
  App.test.tsx                     App-level tests
  a11y.test.tsx                    vitest-axe accessibility tests
  schema.test.ts                   Schema tests
  vitest-axe.d.ts                  Matcher types for vitest-axe
  setupTests.ts                    Registers jest-dom matchers for Vitest
  schema.ts                        Zod schema, form types and initial values
  theme/
    index.ts                       Theme registry and ACTIVE_THEME switch
    viceCity.ts                    Custom GTA VI "Vice City" theme
    AppThemeProvider.tsx           ThemeProvider + CssBaseline
    *.test.ts(x)                   Theme registry and provider tests
  components/
    UserForm.tsx                   Holds the step and the shared form
    Panel.tsx                      Card that wraps the steps
    StepProgress.tsx               Stepper (Details, Personal, Confirm)
    FormTextField.tsx              MUI text field wired to React Hook Form
    StepActions.tsx                Back (left) and Continue (right) buttons
    FormUserDetails.tsx            Step 1: name and email
    FormPersonalDetails.tsx        Step 2: occupation, city and bio
    Confirm.tsx                    Step 3: summary
    Success.tsx                    Step 4: success message
    visuallyHidden.ts              Screen-reader-only text style
    *.test.tsx                     Component tests (one per component)
```

`UserForm` creates one React Hook Form instance for all steps and validates only the current step's fields before moving on. `schema.ts` defines the fields, which are optional and which fields belong to each step (`steps`). On every step change, focus moves to the new step heading.

## Testing

```bash
npm test                     # Vitest watch mode
npm run test:coverage        # unit/component tests once, with coverage thresholds
npm run test:e2e             # all Playwright projects
npm run test:all             # lint, type-check, coverage, then E2E
npx vitest run src/App.test.tsx -t "<name>"   # one test by name
```

**Unit and component (Vitest + jsdom + Testing Library): 61 tests in 10 files.** They cover the schema, theme resolution, the building blocks, the App flows, focus management, and axe accessibility checks (colour contrast is skipped there because jsdom has no layout). Coverage (v8) has thresholds in `vite.config.ts`.

**End to end (Playwright 1.65): 88 tests across 7 projects.** One-time setup: `npx playwright install chromium firefox`. Playwright starts one dev server per theme, on ports 5180 (viceCity), 5181 (muiLight) and 5182 (muiDark), so those ports must be free.

| Spec                               | What it covers                                             | Projects                          |
| ---------------------------------- | ---------------------------------------------------------- | --------------------------------- |
| `flow`, `validation`, `navigation` | Happy path, validation, keyboard, double submit, focus     | `{chromium,firefox}-viceCity`     |
| `themes`                           | Click-through and `theme-color` meta                       | `{chromium,firefox}` x each theme |
| `a11y`                             | axe (WCAG 2.0 to 2.2 A/AA, incl. contrast) on every screen | `{chromium,firefox}` x each theme |
| `visual`                           | 10 screenshots (5 screens at 1280 and 400 px)              | `visual` (Chromium, viceCity)     |

Visual baselines live in `e2e/__screenshots__` and are committed. File names include the platform (`-darwin`), so Linux CI needs its own baselines: generate them with `npm run test:e2e:update` inside `mcr.microsoft.com/playwright:v1.65.2-noble`. Only update baselines with that script.

Reports: `reports/vitest` (HTML, `npm run test:report`), `reports/playwright` (HTML, `npm run test:e2e:report`) and `coverage/` (HTML). All are git-ignored.

## Environment variables

| Variable        | Description                                                                                                                                                |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_THEME`    | Selects the theme: `viceCity`, `muiLight` or `muiDark` (falls back to `ACTIVE_THEME` for anything else)                                                    |
| `E2E_CACHE_DIR` | Separate Vite cache directory. Playwright sets it per dev server, because Vite allows only one dev server per cache directory. Not meant to be set by hand |

## License

[MIT](LICENSE)
