import { defineConfig } from '@playwright/test';
const baseURL = 'http://127.0.0.1:4327';
export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  use: { baseURL, trace: 'retain-on-failure' },
  workers: 3,
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4327 --ignore-lock',
    url: baseURL,
    reuseExistingServer: true,
  },
});
