// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    headless: false,          // headed para grabar el video
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    video: 'on',              // graba video de cada test
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
