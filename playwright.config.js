const { defineConfig } = require('@playwright/test');

const baseURL = process.env.BASE_URL || 'http://127.0.0.1:8607';

module.exports = defineConfig({
  testDir: 'tests',
  use: { baseURL },
  // Serve the static page unless BASE_URL points at an already-running server.
  webServer: process.env.BASE_URL ? undefined : {
    command: 'python3 -m http.server 8607 --bind 127.0.0.1',
    url: baseURL,
    reuseExistingServer: true,
  },
});
