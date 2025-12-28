import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { BasketPage } from '../pages/BasketPage';

test.describe('Sweet Shop Homework02 - Fresh Suite', () => {
  test('TC-01 - Navigate to About page from navbar', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.goToAbout();
    await expect(page).toHaveURL(/.*about/);
    await expect(page.getByRole('heading', { name: 'Sweet Shop Project' })).toBeVisible();
  });

  test('TC-02 - Login with valid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('test@user.com', 'qwerty');
    await expect(page).toHaveURL(/00efc23d-b605-4f31-b97b-6bb276de447e\.html/);
    await login.expectOnAccountPage();
  });

  test('TC-03 - Add a product to basket updates count', async ({ page }) => {
    const home = new HomePage(page);
    const basket = new BasketPage(page);
    await home.goto();
    await home.addFirstProductToBasket();
    await home.goToBasket();
    await basket.expectOnBasketPage();
    await basket.expectProductCount(1);
  });

  test('TC-04 - Block login with invalid email format', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('invalid', 'qwerty');
    await login.expectInvalidEmail();
    await expect(page).toHaveURL(/.*login/);
  });

  test('TC-06 - Empty basket when already empty', async ({ page }) => {
    const home = new HomePage(page);
    const basket = new BasketPage(page);

    await home.goto();
    await home.addFirstProductToBasket();

    await home.goToBasket();
    await basket.expectOnBasketPage();
    await basket.expectProductCount(1);
    await basket.emptyBasket();
    await basket.expectProductCount(0);
  });
});
