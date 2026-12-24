import process from 'node:process';
import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.PORT ?? 3100);
const phone = { width: 390, height: 844 };

// Tests run against the production build, so run `npm run build` first.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['github']] : 'list',
  use: { baseURL: `http://127.0.0.1:${port}` },
  webServer: {
    command: 'node e2e/serve.mjs',
    port,
    env: { PORT: String(port) },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'chromium-mobile', use: { ...devices['Pixel 7'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // Playwright can't emulate a phone in Firefox, so only the viewport is mobile.
    { name: 'firefox-mobile', use: { ...devices['Desktop Firefox'], viewport: phone } },
    // WebKit is Safari's engine, though not Safari itself.
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'webkit-mobile', use: { ...devices['iPhone 15'] } },
  ],
});
