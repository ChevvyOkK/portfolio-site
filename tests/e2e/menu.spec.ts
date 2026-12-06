import { expect, test } from "@playwright/test";

// These tests cover the menu and windows, not the scene: the still frame keeps a
// GPU-less CI runner from spending its CPU on WebGL and timing out the clicks.
test.beforeEach(async ({ page }) => {
  await page.goto("/en?static");
});

test("the menu follows the keyboard and Escape goes back", async ({ page }) => {
  const skills = page.getByRole("button", { name: "Skills" });
  await page.keyboard.press("ArrowDown");
  await expect(skills).toHaveAttribute("data-selected", "true");
  await page.keyboard.press("Enter");
  await expect(skills).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("heading", { level: 2, name: "Skills" })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(skills).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("heading", { level: 2, name: "Skills" })).toBeHidden();
});

test("a category window opens from its card and closes with Escape and the backdrop", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Projects" }).click();
  const card = page.getByRole("button", { name: /GTA5 RP servers/ });
  await card.click();

  const dialog = page.getByRole("dialog", { name: "GTA5 RP servers" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await expect(dialog.getByText("244 + 44 tests")).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(card).toBeFocused();

  await card.click();
  await expect(dialog).toBeVisible();
  await page.mouse.click(10, 10);
  await expect(dialog).toBeHidden();
});

test("every project links to its repository on GitHub", async ({ page }) => {
  await page.getByRole("button", { name: "Projects" }).click();
  const cards = page.locator(".cat");
  await expect(cards).toHaveCount(4);

  const repos: string[] = [];
  for (let i = 0; i < 4; i++) {
    await cards.nth(i).click();
    const dialog = page.getByRole("dialog");
    const links = dialog.getByRole("link", { name: /^Code · / });
    for (const href of await links.evaluateAll((els) => els.map((a) => a.getAttribute("href")))) {
      expect(href).toMatch(/^https:\/\/github\.com\/ChevvyOkK\/[\w-]+$/);
      repos.push(href!);
    }
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  }
  expect(repos).toHaveLength(25);
});

test("the contacts panel offers the CV in the page language", async ({ page }) => {
  await page.getByRole("button", { name: "Contact" }).click();
  await expect(page.getByRole("link", { name: /^CV(?! —)/ })).toHaveAttribute(
    "href",
    "/cv/Pavel_Dounar_CV_EN.pdf",
  );
});

test("the contacts panel also offers the Systems CV", async ({ page }) => {
  await page.getByRole("button", { name: "Contact" }).click();
  await expect(page.getByRole("link", { name: /CV — Systems/ })).toHaveAttribute(
    "href",
    "/cv/Pavel_Dounar_CV_Systems_EN.pdf",
  );
});
