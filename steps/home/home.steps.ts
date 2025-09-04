import { Given, When, Then } from "@cucumber/cucumber";
import { chromium, Browser, Page, expect } from "@playwright/test";
import { HomePage } from "../../src/page-objects/HomePage";

let browser: Browser;
let page: Page;
let homePage: HomePage;

Given("I open the homepage", async function () {
  browser = await chromium.launch({ headless: false, slowMo: 200 });
  const context = await browser.newContext();
  page = await context.newPage();
  homePage = new HomePage(page);
  await homePage.goto();
});

When("the page is loaded", async function () {
  await homePage.assertLoaded();
});

Then("I should see the {string} link", async function (linkText: string) {
  const locator = page.getByRole("link", { name: linkText });
  await expect(locator).toBeVisible();
  await browser.close();
});
