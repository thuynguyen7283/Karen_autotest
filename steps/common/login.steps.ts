import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium, Browser, Page } from "playwright";
import { LoginPage } from "../../src/page-objects/LoginPage";

setDefaultTimeout(60 * 1000);

let browser: Browser;
let page: Page;
let loginPage: LoginPage;

Given("I open the login page", async function () {
  browser = await chromium.launch({ headless: false, slowMo: 200 });
  const context = await browser.newContext();
  page = await context.newPage();
  loginPage = new LoginPage(page);
  await page.goto("https://demo.bastisapp.com/backoffice/login", { timeout: 30000 });
  await page.waitForSelector("#LoginForm_username");
});

When("I input valid username", async function () {
  await loginPage.enterUsername("admin");
});

When("I input valid password", async function () {
  await loginPage.enterPassword("admin");
});

When("I click on Sign in button", async function () {
  await loginPage.clickSignIn();
  await page.waitForTimeout (8000);
});

// 👉 expose browser + page cho step khác dùng
export { browser, page };
