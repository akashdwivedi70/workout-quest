// Tests run against dist-test/ (built by `npm run build`) straight from disk, at a small phone size.
// Locally you can use an installed Chrome instead of Playwright's: PW_CHANNEL=chrome npm test
import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    viewport: { width: 360, height: 800 },
    channel: process.env.PW_CHANNEL || undefined,
    launchOptions: { args: ['--no-sandbox'] },
  },
});
