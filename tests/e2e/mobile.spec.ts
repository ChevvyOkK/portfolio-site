import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });

const noHorizontalScroll = (page: import("@playwright/test").Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

test("the phone layout fits 375 px and panels and windows take the whole screen", async ({
  page,
}) => {
  await page.goto("/ru");
  await expect(page.locator(".stage")).toHaveAttribute("data-stage", "static");
  expect(await noHorizontalScroll(page)).toBe(true);

  await page.getByRole("button", { name: "Проекты" }).tap();
  const panel = page.locator("#panel-projects");
  await expect(panel).toBeVisible();
  await expect.poll(() => panel.evaluate((el) => el.getBoundingClientRect().width)).toBe(375);
  await expect(panel.getByRole("button", { name: /Закрыть/ })).toBeFocused();

  await page.getByRole("button", { name: /Серверы GTA5 RP/ }).tap();
  const dialog = page.getByRole("dialog", { name: "Серверы GTA5 RP" });
  await expect(dialog).toBeVisible();
  await expect
    .poll(() => dialog.evaluate((el) => [el.clientWidth, el.getBoundingClientRect().height]))
    .toEqual([375, 812]);
  expect(await noHorizontalScroll(page)).toBe(true);

  await dialog.locator(".win-body").evaluate((scroll) => (scroll.scrollTop = scroll.scrollHeight));
  const closeDialog = dialog.getByRole("button", { name: "Закрыть" });
  await expect(closeDialog).toBeInViewport();
  await dialog.getByRole("button", { name: "Закрыть" }).tap();
  await expect(dialog).toBeHidden();
  await panel.getByRole("button", { name: /Закрыть/ }).tap();
  await expect(panel).toBeHidden();
});

test("short screens can scroll to Contact, open it and close via the visible button", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/en?static");
  const contact = page.getByRole("button", { name: "Contact", exact: true });
  await contact.tap();
  const panel = page.locator("#panel-contact");
  const close = panel.getByRole("button", { name: /Close/ });
  await expect(close).toBeFocused();
  await expect(page.locator("main.ui")).toHaveAttribute("inert", "");
  await page.keyboard.press("Tab");
  await expect(panel.getByRole("link", { name: /Telegram/ })).toBeFocused();
  await close.tap();
  await expect(contact).toBeFocused();
  await expect(page.getByRole("link", { name: /Switch to Русский/ })).toBeVisible();
});
