import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountPage extends BasePage {
  // Locators
  private readonly welcomeMessage = this.page.locator('#leftPanel .smallText');
  private readonly accountTable = this.page.locator('#accountTable');
  private readonly totalBalance = this.page.locator('#rightPanel table tbody tr:last-child td:last-child');
  private readonly accountBalance = this.page.locator('#accountTable tbody tr:first-child td:last-child');
  private readonly logoutLink = this.page.locator('a[href*="logout"]');
  private readonly rightPanelHeading = this.page.locator('#rightPanel h1');
  private readonly accountRows = this.page.locator('#accountTable tbody tr');

  constructor(page: Page) {
    super(page);
  }

  async getWelcomeText(): Promise<string> {
    try {
      await this.welcomeMessage.waitFor({ timeout: 5000 });
      return (await this.welcomeMessage.textContent()) ?? '';
    } catch {
      return '';
    }
  }

  async isLoggedIn(): Promise<boolean> {
    try {
      await this.logoutLink.waitFor({ timeout: 5000 });
      return await this.logoutLink.isVisible();
    } catch {
      return false;
    }
  }

  async getAccountBalance(): Promise<string> {
    try {
      await this.accountBalance.waitFor({ timeout: 5000 });
      const text = await this.accountBalance.textContent();
      return text?.trim() ?? 'N/A';
    } catch {
      return 'N/A';
    }
  }

  async getTotalBalance(): Promise<string> {
    try {
      await this.totalBalance.waitFor({ timeout: 5000 });
      const text = await this.totalBalance.textContent();
      return text?.trim() ?? 'N/A';
    } catch {
      return 'N/A';
    }
  }

  async getAllAccountBalances(): Promise<{ account: string; balance: string }[]> {
    const results: { account: string; balance: string }[] = [];
    try {
      await this.accountRows.first().waitFor({ timeout: 5000 });
      const rowCount = await this.accountRows.count();
      for (let i = 0; i < rowCount; i++) {
        const row = this.accountRows.nth(i);
        const cells = row.locator('td');
        const accountNo = (await cells.nth(0).textContent())?.trim() ?? '';
        const balance = (await cells.nth(1).textContent())?.trim() ?? '';
        if (accountNo) results.push({ account: accountNo, balance });
      }
    } catch {
      // table not present
    }
    return results;
  }

  async getDashboardHeading(): Promise<string> {
    try {
      await this.rightPanelHeading.waitFor({ timeout: 5000 });
      return (await this.rightPanelHeading.textContent()) ?? '';
    } catch {
      return '';
    }
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
    await this.page.waitForLoadState('domcontentloaded');
  }
}
