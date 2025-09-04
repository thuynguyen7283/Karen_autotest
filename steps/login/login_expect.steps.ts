import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { LoginPage } from "../../src/page-objects/LoginPage";
import { browser, page } from "../common/login.steps";

Then("I should be redirected to the dashboard", async function () {
  // Lấy text trong element chứa email
  const emailText = await page.locator("p.dim").innerText();

  // Expect email có trong text
  expect(emailText).toContain("bastikikang@gmail.com");
  await browser.close();
});
