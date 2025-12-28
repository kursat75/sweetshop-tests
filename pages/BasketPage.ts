import { expect, Locator, Page } from '@playwright/test';

export class BasketPage {
  readonly page: Page;
  readonly basketHeading: Locator;
  readonly basketCountBadge: Locator;
  readonly productItems: Locator;
  readonly emptyBasketLink: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.basketHeading = page.getByRole('heading', { name: 'Your Basket', exact: true });
    this.basketCountBadge = page.locator('#basketCount');
    this.productItems = page.locator('#basketItems li.lh-condensed');
    this.emptyBasketLink = page.getByRole('link', { name: 'Empty Basket' });
    this.checkoutButton = page.getByRole('button', { name: 'Continue to checkout' });
  }

  async goto() {
    await this.page.goto('/basket');
  }

  async emptyBasket() {
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.emptyBasketLink.click();
  }

  async expectOnBasketPage() {
    await expect(this.basketHeading).toBeVisible();
  }

  async expectBasketCount(count: number) {
    await expect(this.basketCountBadge).toHaveText(String(count));
  }

  async expectProductCount(count: number) {
    await expect(this.productItems).toHaveCount(count);
  }
}
