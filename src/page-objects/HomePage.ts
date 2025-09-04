import { Page, expect } from "@playwright/test";

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto("https://playwright.dev/");
  }

  async assertLoaded() {
    await expect(this.page).toHaveTitle(/Playwright/);
  }
}
