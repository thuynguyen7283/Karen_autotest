import { Page } from "playwright";

export class LoginPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async enterUsername(username: string) {
    await this.page.fill("#LoginForm_username", username);
  }

  async enterPassword(password: string) {
    await this.page.fill("#LoginForm_password", password);
  }

  async clickSignIn() {
    await this.page.click('input[type="submit"][value="Sign in"]');
  }
}
