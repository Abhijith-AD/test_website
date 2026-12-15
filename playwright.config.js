const { defineConfig } = require('@playwright/test');

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:8607';

module.exports = defineConfig({
  testDir: 'tests',
  use: { baseURL },
  // Build and serve the production bundle unless BASE_URL points at an already-running server.
  webServer: process.env.BASE_URL ? undefined : {
    command: 'npm run build && npx vite preview --port 8607 --strictPort --host 127.0.0.1',
    url: baseURL,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
