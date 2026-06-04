// @ts-check
import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.test' });

export default defineConfig({
  testDir: './tests',
  fullyParallel: false, // keep serial within each spec; cross-spec parallelism via workers
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : 1,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },
  projects: [
    // --- Setup: create authenticated state once ---
    {
      name: 'setup',
      testMatch: /global\.setup\.js/,
    },
    // --- Desktop Chrome (primary) ---
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'fixtures/auth.json',
      },
      dependencies: ['setup'],
    },
    // --- Mobile viewport smoke ---
    {
      name: 'mobile-chrome',
      use: {
        ...devices['Pixel 5'],
        storageState: 'fixtures/auth.json',
      },
      dependencies: ['setup'],
      testMatch: /*(dashboard|auth)*.spec.js/,
    },
  ],
});
