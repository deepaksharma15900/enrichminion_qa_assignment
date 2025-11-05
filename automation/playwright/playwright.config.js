// playwright.config.js
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  retries: 1,
  use: {
    headless: true,
    baseURL: 'https://enrichminion.vercel.app',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
});
