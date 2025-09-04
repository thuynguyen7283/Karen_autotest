import { Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { browser, page } from "../common/login.steps";

Then("I should see the commission value for the current month", async function () {
await page.waitForTimeout (8000);
const labels = [
    "Commission this week",
    "Commission this month",
    "Subscriptions this month",
  ];

  for (const labelText of labels) {
    // tìm label
    const label = page.locator(`h6:text("${labelText}")`);
    await expect(label).toBeVisible();

    // lấy sibling h6 cùng cấp
    const value = await label.locator("xpath=following-sibling::h6").innerText();

    console.log(`${labelText}: ${value}`);

    // kiểm tra giá trị bắt đầu bằng $
    expect(value.trim()).toMatch(/^\$/);
  }
});


