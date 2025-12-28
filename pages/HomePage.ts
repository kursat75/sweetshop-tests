import { expect, Locator, Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly sweetsLink: Locator;
  readonly aboutLink: Locator;
  readonly loginLink: Locator;
  readonly basketLink: Locator;
  readonly basketCountBadge: Locator;
  readonly addToBasketLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sweetsLink = page.getByRole('link', { name: 'Sweets', exact: true });
    this.aboutLink = page.getByRole('link', { name: 'About' });
    this.loginLink = page.getByRole('link', { name: 'Login' });
    this.basketLink = page.getByRole('link', { name: /Basket/ });
    this.basketCountBadge = page.locator('a[href="/basket"] .badge');
    this.addToBasketLinks = page.locator('a.addItem');
  }

  async goto() {
    await this.page.goto('/');
  }

  async goToSweets() {
    await this.sweetsLink.click();
  }

  async goToAbout() {
    await this.aboutLink.click();
  }

  async goToLogin() {
    await this.loginLink.click();
  }

  async goToBasket() {
    await this.basketLink.click();
  }

  async addFirstProductToBasket() {
    await this.page.goto('/sweets');
    await this.addToBasketLinks.first().waitFor({ state: 'visible' });
    await this.page.evaluate(() => {
      const el = document.querySelector('a.addItem');
      if (el) {
        el.click();
      }
    });
    await this.page.waitForFunction(() => localStorage.length > 0);
  }

  async expectBasketCount(count: number) {
    await expect(this.basketCountBadge).toHaveText(String(count));
  }

  async expectNavVisible() {
    await expect(this.sweetsLink).toBeVisible();
    await expect(this.aboutLink).toBeVisible();
    await expect(this.loginLink).toBeVisible();
    await expect(this.basketLink).toBeVisible();
  }
}
