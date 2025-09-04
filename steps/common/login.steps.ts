import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { chromium, Browser, Page } from "playwright";
import { LoginPage } from "../../src/page-objects/LoginPage";

setDefaultTimeout(60 * 1000); // tăng timeout step lên 60s

let browser: Browser;
let page: Page;
let loginPage: LoginPage;

Given("I open the login page", async function () {
  browser = await chromium.launch({ headless: false, slowMo: 200 });
  const context = await browser.newContext();
  page = await context.newPage();
  loginPage = new LoginPage(page);

  // ⚠️ đổi sang URL thật của bạn
  await page.goto("https://demo.bastisapp.com/backoffice/login", { timeout: 30000 });

  // chờ input username xuất hiện
  await page.waitForSelector("#LoginForm_username", { timeout: 10000 });
});

When("I input valid username", async function () {
  await loginPage.enterUsername("admin"); // thay username thật
});

When("I input valid password", async function () {
  await loginPage.enterPassword("admin"); // thay password thật
});

When("I click on Sign in button", async function () {
  await loginPage.clickSignIn();
  await page.waitForTimeout (5000);
});

Then("I should be redirected to the dashboard", async function () {
  // Lấy text trong element chứa email
  const emailText = await page.locator("p.dim").innerText();

  // Expect email có trong text
  expect(emailText).toContain("bastikikang@gmail.com");
  await browser.close();
});
