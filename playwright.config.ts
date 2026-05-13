import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  fullyParallel: true,
  workers: 1,
  expect: {
    timeout: 15000
  },
  reporter: [['html', { open: 'always' }],['junit', { outputFile: 'results.xml' }],['json', { outputFile: 'results.json' }
  ],['line'],['allure-playwright']],

  use: {
    baseURL: 'https://www.saucedemo.com',
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure'
    
  }
});