import { defineConfig, devices } from "@playwright/test";
import type { PlaywrightTestOptions, Project } from "@playwright/test";
import type { ThemeName } from "./e2e/fixtures";

interface Options {
  themeName: ThemeName;
}

const themePorts: Record<ThemeName, number> = {
  viceCity: 5180,
  muiLight: 5181,
  muiDark: 5182
};
const themeNames = Object.keys(themePorts) as ThemeName[];
const browsers = {
  chromium: devices["Desktop Chrome"],
  firefox: devices["Desktop Firefox"]
};

const projects: Project<PlaywrightTestOptions & Options>[] = [];
for (const [browser, device] of Object.entries(browsers)) {
  for (const themeName of themeNames) {
    const base = {
      name: `${browser}-${themeName}`,
      use: {
        ...device,
        baseURL: `http://localhost:${themePorts[themeName]}`,
        themeName
      }
    };
    projects.push(
      themeName === "viceCity"
        ? { ...base, testIgnore: "visual.spec.ts" }
        : { ...base, testMatch: ["themes.spec.ts", "a11y.spec.ts"] }
    );
  }
}
projects.push({
  name: "visual",
  testMatch: "visual.spec.ts",
  use: {
    ...devices["Desktop Chrome"],
    deviceScaleFactor: 1,
    baseURL: `http://localhost:${themePorts.viceCity}`,
    themeName: "viceCity"
  }
});

export default defineConfig<Options>({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  outputDir: "test-results",
  reporter: [
    ["list"],
    ["html", { outputFolder: "reports/playwright", open: "never" }]
  ],
  snapshotPathTemplate:
    "{testDir}/__screenshots__/{testFilePath}/{arg}-{projectName}-{platform}{ext}",
  expect: {
    toHaveScreenshot: {
      animations: "disabled",
      caret: "hide",
      scale: "css",
      maxDiffPixelRatio: 0.002
    }
  },
  use: { trace: "on-first-retry", colorScheme: "light" },
  projects,
  webServer: themeNames.map(theme => ({
    command: `npm run dev -- --port ${themePorts[theme]} --strictPort`,
    url: `http://localhost:${themePorts[theme]}`,
    reuseExistingServer: false,
    timeout: 60_000,
    env: {
      VITE_THEME: theme,
      E2E_CACHE_DIR: `node_modules/.vite-e2e-${theme}`
    }
  }))
});
