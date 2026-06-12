import { test, expect } from "@playwright/test";
test("rateLock.com", async ({ page }) => {
  test.setTimeout(120000);

  await page.goto("https://ratelock.loandna.com/");
  await page.getByPlaceholder("Enter username").fill("lendertwo@ldna.com");
  await page.getByPlaceholder("Enter password").fill("loanDNA@1234");
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.getByRole("button", { name: "New Loan Product Search" }).click();
  await page.getByRole("combobox", { name: "Product Category" }).click();
  await page.getByRole("option", { name: "Conventional" }).click();
  await page.getByRole("textbox", { name: "FICO Score" }).fill("700");
  await page.getByRole("combobox", { name: "Occupancy" }).click();
  await page.getByRole("option", { name: "Primary Residence" }).click();
  await page.getByRole("combobox", { name: "Property Type" }).click();
  await page.getByRole("option", { name: "2 Unit" }).click();
  await page.getByPlaceholder("Zip Code").fill("10001");
  await page.getByRole("combobox", { name: "Self Employed" }).click();
  await page.getByRole("option", { name: "Yes" }).click();
  await page.getByRole("textbox", { name: "Monthly Income" }).fill("10000");
  await page.getByRole("textbox", { name: "Liabilities" }).fill("2000");
  await page.getByRole("combobox", { name: "Document Type" }).click();
  await page
    .getByRole("option", { name: "Alternative Documentation (Alt Doc)" })
    .click();
  await page.getByRole("combobox", { name: "Citizenship" }).click();
  await page.getByRole("option", { name: "U.S Citizen" }).click();
  await page.waitForTimeout(2000);
  await expect(page.getByText("Term and Options")).toBeVisible();
  await page.getByRole("combobox", { name: "Amortization Type" }).click();
  await page.waitForTimeout(2000);
  await page.getByRole("option", { name: "Adjustable Rate" }).click();
  await page.waitForTimeout(2000);
  await page.getByRole("combobox", { name: "Term in Months" }).click();
  await page.waitForTimeout(2000);
  await page.getByRole("option", { name: "360" }).click();
  await page.waitForTimeout(2000);

  await page.getByRole("combobox", { name: "Loan Purpose" }).click();
  await page.waitForTimeout(2000);
  await page.getByRole("option", { name: "Purchase" }).click();
  await page.waitForTimeout(2000);
  await page.getByText("Purchase Value").fill("600000");
  await page.waitForTimeout(2000);
  await page.getByText("Loan Value").fill("100000");
  await page.waitForTimeout(2000);
  await page.getByRole("button", { name: "Find Loan Products" }).click();
  await page.waitForTimeout(4000);
  await expect(page).toHaveURL(
    "https://ratelock.loandna.com/product-search/new",
  );
   await page.waitForTimeout(4000);
});
