import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './playwright',
  reporter: [['html', { outputFolder: '../../output/e2e/sdd015/report', open: 'never' }], ['list']],
  use: { baseURL: 'http://localhost:5173', screenshot: 'only-on-failure', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run dev -- --port 5173 --strictPort',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
    timeout: 60000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  timeout: 120000,
});
