import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('/');
  }

  async login(user: string, password: string) {
    await this.page.getByTestId('username').fill(user);
    await this.page.getByTestId('password').fill(password);
    await this.page.getByTestId('login-button').click();
  }

  async expectError(message: string | RegExp) {
    await expect(this.page.getByTestId('error')).toContainText(message);
  }
}
