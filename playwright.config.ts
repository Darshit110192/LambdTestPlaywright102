import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  use: {
    // Remove or comment out the line below to run locally
    // connectOptions: { wsEndpoint },
    
    // Configure to use a local browser
    baseURL: 'https://www.lambdatest.com/selenium-playground',
    headless: false,
    
    // Set a project to define which local browser to use
    // projects section below will handle this
  },
  
  // This is how you define which browsers to run on locally
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});