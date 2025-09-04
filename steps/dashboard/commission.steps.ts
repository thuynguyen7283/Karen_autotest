import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { chromium, Browser, Page } from "playwright";
import { LoginPage } from "../../src/page-objects/LoginPage";

setDefaultTimeout(60 * 1000); // 60s timeout cho mỗi step

let browser: Browser;
let page: Page;
let loginPage: LoginPage;

Given("I open the login page", async function () {
  browser = await chromium.launch({ headless: false, slowMo: 200 });
  const context = await browser.newContext();
  page = await context.newPage();
  loginPage = new LoginPage(page);

  // ⚠️ chỉnh lại URL thật
  await page.goto("https://demo.bastisapp.com/backoffice/login", { timeout: 30000 });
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
});

Then("I should see the commission value for the current month", async function () {
  // check commission section visible
  const commissionLabel = page.locator("h6:text('Commission this week')");
  await expect(commissionLabel).toBeVisible();

  // lấy giá trị commission
  const commissionValue = await page.locator("h6.m-0.position-relative").innerText();
  console.log("Commission value:", commissionValue);

  // expect commission phải bắt đầu bằng ký hiệu $
  expect(commissionValue).toMatch(/^\$/);

  await browser.close();
});
