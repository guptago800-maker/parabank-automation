import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegisterPage extends BasePage {
  // Locators
  private readonly firstNameInput = this.page.locator('input[id="customer.firstName"]');
  private readonly lastNameInput = this.page.locator('input[id="customer.lastName"]');
  private readonly addressInput = this.page.locator('input[id="customer.address.street"]');
  private readonly cityInput = this.page.locator('input[id="customer.address.city"]');
  private readonly stateInput = this.page.locator('input[id="customer.address.state"]');
  private readonly zipCodeInput = this.page.locator('input[id="customer.address.zipCode"]');
  private readonly phoneInput = this.page.locator('input[id="customer.phoneNumber"]');
  private readonly ssnInput = this.page.locator('input[id="customer.ssn"]');
  private readonly usernameInput = this.page.locator('input[id="customer.username"]');
  private readonly passwordInput = this.page.locator('input[id="customer.password"]');
  private readonly confirmPasswordInput = this.page.locator('input[id="repeatedPassword"]');
  private readonly registerButton = this.page.locator('input[value="Register"]');
  private readonly successMessage = this.page.locator('#rightPanel p');
  private readonly errorMessage = this.page.locator('.error');
  private readonly usernameError = this.page.locator('span[id="customer.username.errors"]');

  constructor(page: Page) {
    super(page);
  }

  async fillRegistrationForm(data: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
    ssn: string;
    username: string;
    password: string;
  }): Promise<void> {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.addressInput.fill(data.address);
    await this.cityInput.fill(data.city);
    await this.stateInput.fill(data.state);
    await this.zipCodeInput.fill(data.zipCode);
    await this.phoneInput.fill(data.phone);
    await this.ssnInput.fill(data.ssn);
    await this.usernameInput.fill(data.username);
    await this.passwordInput.fill(data.password);
    await this.confirmPasswordInput.fill(data.password);
  }

  async clickRegister(): Promise<void> {
    await this.registerButton.click();
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async getSuccessMessage(): Promise<string> {
    return (await this.successMessage.textContent()) ?? '';
  }

  async getUsernameError(): Promise<string> {
    try {
      await this.usernameError.waitFor({ state: 'visible', timeout: 5000 });
      return (await this.usernameError.textContent()) ?? '';
    } catch {
      return '';
    }
  }

  async isRegistrationSuccessful(): Promise<boolean> {
    const url = this.page.url();
    const text = await this.successMessage.textContent().catch(() => '');
    return url.includes('register') === false ||
      (text !== null && text.toLowerCase().includes('welcome'));
  }
}
