import { defineConfig } from "@playwright/test";

export default defineConfig({
  use: {
    baseURL: "https://playwright.dev",
    headless: false, // Luôn mở UI
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  }
});
