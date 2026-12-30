import { defineConfig } from '@playwright/test';

const port = Number(process.env.TEST_PORT ?? 3210);

export default defineConfig({
  testDir: 'tests/browser',
  workers: 1,
  timeout: 45_000,
  use: {
    baseURL: `http://localhost:${port}`,
    channel: 'chrome',
    colorScheme: 'light',
  },
  webServer: {
    command: `pnpm start -p ${port}`,
    port,
    reuseExistingServer: true,
  },
});
