
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  reporter: 'list',

  use: {
    baseURL: 'http://127.0.0.1:5500',
    browserName: 'chromium'
  },

  webServer: {
    command: 'npx http-server . -p 5500',
    url: 'http://127.0.0.1:5500',
    reuseExistingServer: false,
    timeout: 30000
  }
});
