import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly invalidEmailMessage: Locator;
  readonly invalidPasswordMessage: Locator;
  readonly accountHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByLabel('Email address');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.invalidEmailMessage = page.getByText('Please enter a valid email address.');
    this.invalidPasswordMessage = page.getByText('Please enter a valid password.');
    this.accountHeading = page.getByRole('heading', { name: 'Your Account' });
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectInvalidEmail() {
    await expect(this.invalidEmailMessage).toBeVisible();
  }

  async expectInvalidPassword() {
    await expect(this.invalidPasswordMessage).toBeVisible();
  }

  async expectOnAccountPage() {
    await expect(this.accountHeading).toBeVisible();
  }
}
