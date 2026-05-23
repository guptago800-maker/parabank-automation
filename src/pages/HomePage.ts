import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // Locators
  private readonly registerLink = this.page.locator('a[href*="register"]');
  private readonly loginUsernameInput = this.page.locator('input[name="username"]');
  private readonly loginPasswordInput = this.page.locator('input[name="password"]');
  private readonly loginButton = this.page.locator('input[value="Log In"]');
  private readonly loginError = this.page.locator('.error');

  constructor(page: Page) {
    super(page);
  }

  async goToHomePage(): Promise<void> {
    await this.navigate('/parabank/index.htm?ConnType=JDBC');
  }

  async clickRegister(): Promise<void> {
    await this.registerLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async login(username: string, password: string): Promise<void> {
    await this.loginUsernameInput.fill(username);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getLoginError(): Promise<string> {
    return (await this.loginError.textContent()) ?? '';
  }
}
