/**
 * ParaBank Automation Test Suite
 * Framework: Playwright + TypeScript
 * Pattern: BDD (Given/When/Then) + Page Object Model (POM)
 * Author: Gourav Gupta
 *
 * Test Coverage:
 * 1. Successful account registration
 * 2. Login with registered credentials + print balance
 * 3. Full E2E — register → login → print balance
 * 4. Negative — invalid login
 * 5. Negative — duplicate username
 * 6. Negative — empty form validation
 * 7. Logout flow
 */

import { test, expect } from '../../src/fixtures/pageFixtures';
import userData from '../../src/test-data/user.json';

// ─────────────────────────────────────────────────────────────
// Helper to generate unique username to avoid duplicate conflicts
// ─────────────────────────────────────────────────────────────
function uniqueUsername(): string {
  return `Gourav_${Date.now()}`;
}

// ─────────────────────────────────────────────────────────────
// FEATURE: ParaBank Sign Up and Sign In Flow
// ─────────────────────────────────────────────────────────────

test.describe('Feature: ParaBank Sign Up and Sign In Flow', () => {

  // Ensure Gourav99 exists on the server before any test that depends on it
  test.beforeAll(async ({ browser }) => {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    try {
      await page.goto('https://parabank.parasoft.com/parabank/register.htm');
      await page.locator('input[id="customer.firstName"]').fill(userData.newUser.firstName);
      await page.locator('input[id="customer.lastName"]').fill(userData.newUser.lastName);
      await page.locator('input[id="customer.address.street"]').fill(userData.newUser.address);
      await page.locator('input[id="customer.address.city"]').fill(userData.newUser.city);
      await page.locator('input[id="customer.address.state"]').fill(userData.newUser.state);
      await page.locator('input[id="customer.address.zipCode"]').fill(userData.newUser.zipCode);
      await page.locator('input[id="customer.phoneNumber"]').fill(userData.newUser.phone);
      await page.locator('input[id="customer.ssn"]').fill(userData.newUser.ssn);
      await page.locator('input[id="customer.username"]').fill(userData.existingUser.username);
      await page.locator('input[id="customer.password"]').fill(userData.existingUser.password);
      await page.locator('input[id="repeatedPassword"]').fill(userData.existingUser.password);
      await page.locator('input[value="Register"]').click();
      await page.waitForLoadState('domcontentloaded');
    } catch {
      // Account may already exist — that's fine
    } finally {
      await ctx.close();
    }
  });

  // ───────────────────────────────────────────────────────────
  // SCENARIO 1: Successful Registration
  // Tags: @signup @smoke
  // ───────────────────────────────────────────────────────────
  test('@signup @smoke - Successfully create a new account with valid details', async ({
    page,
    homePage,
    registerPage,
  }) => {
    const testUsername = uniqueUsername();

    // GIVEN: I am on the ParaBank home page
    console.log('\n[GIVEN] I am on the ParaBank home page');
    await homePage.goToHomePage();

    // WHEN: I navigate to the registration page
    console.log('[WHEN] I navigate to the registration page');
    await homePage.clickRegister();
    await expect(page).toHaveURL(/register/);

    // AND: I fill in the registration form with valid details
    console.log('[AND] I fill in the registration form with valid details');
    await registerPage.fillRegistrationForm({
      ...userData.newUser,
      username: testUsername,
    });

    // AND: I submit the registration form
    console.log('[AND] I submit the registration form');
    await registerPage.clickRegister();

    // THEN: I should see a successful registration message
    console.log('[THEN] Verifying successful registration message');
    const successMsg = await registerPage.getSuccessMessage();
    console.log(`  ✔ Registration message: "${successMsg}"`);
    expect(successMsg.toLowerCase()).toContain('successfully');
  });

  // ───────────────────────────────────────────────────────────
  // SCENARIO 2: Login with registered credentials + print balance
  // Tags: @login @smoke
  // ───────────────────────────────────────────────────────────
  test('@login @smoke - Successfully log in and print account balance', async ({
    homePage,
    accountPage,
  }) => {
    const { username, password } = userData.existingUser;

    // GIVEN: I am on the ParaBank home page
    console.log('\n[GIVEN] I am on the ParaBank home page');
    await homePage.goToHomePage();

    // WHEN: I enter username and password
    console.log(`[WHEN] I enter username "${username}" and password`);
    // AND: I click the login button
    console.log('[AND] I click the login button');
    await homePage.login(username, password);

    // THEN: I should be logged in successfully
    console.log('[THEN] Verifying login success');
    const isLoggedIn = await accountPage.isLoggedIn();
    expect(isLoggedIn).toBe(true);

    // AND: I should see the account overview page
    const heading = await accountPage.getDashboardHeading();
    console.log(`  ✔ Dashboard heading: "${heading}"`);

    // AND: Print the balance displayed on the page post-login
    console.log('[AND] Printing account balance displayed post-login');
    const balances = await accountPage.getAllAccountBalances();

    if (balances.length > 0) {
      console.log('\n  ┌─────────────────────────────────────┐');
      console.log('  │       ACCOUNT BALANCES POST-LOGIN    │');
      console.log('  ├──────────────────┬──────────────────┤');
      console.log('  │ Account Number   │ Balance          │');
      console.log('  ├──────────────────┼──────────────────┤');
      for (const row of balances) {
        console.log(`  │ ${row.account.padEnd(16)} │ ${row.balance.padEnd(16)} │`);
      }
      console.log('  └──────────────────┴──────────────────┘\n');
    } else {
      const balance = await accountPage.getAccountBalance();
      console.log(`\n  💰 Account Balance Post-Login: ${balance}\n`);
    }
  });

  // ───────────────────────────────────────────────────────────
  // SCENARIO 3: Full E2E — Register → Login → Print Balance
  // Tags: @e2e @smoke
  // ───────────────────────────────────────────────────────────
  test('@e2e @smoke - Register a new account then log in and print balance', async ({
    page,
    homePage,
    registerPage,
    accountPage,
  }) => {
    const testUsername = uniqueUsername();
    const { password } = userData.newUser;

    // GIVEN: I am on the ParaBank home page
    console.log('\n[GIVEN] I am on the ParaBank home page');
    await homePage.goToHomePage();

    // WHEN: I navigate to the registration page
    console.log('[WHEN] I navigate to the registration page');
    await homePage.clickRegister();
    await expect(page).toHaveURL(/register/);

    // AND: I fill in the registration form
    console.log('[AND] I fill in the registration form with valid details');
    await registerPage.fillRegistrationForm({
      ...userData.newUser,
      username: testUsername,
    });

    // AND: I submit the registration form
    console.log('[AND] I submit the registration form');
    await registerPage.clickRegister();

    // THEN: I should see a successful registration message
    const successMsg = await registerPage.getSuccessMessage();
    console.log(`[THEN] Registration message: "${successMsg}"`);
    expect(successMsg.toLowerCase()).toContain('successfully');

    // WHEN: Registration auto-logs in — log out first so we can test the login flow
    console.log('[WHEN] I log out to end the registration session');
    await accountPage.logout();

    // AND: I enter username and password
    console.log(`[AND] I enter username "${testUsername}" and password`);
    // AND: I click the login button
    console.log('[AND] I click the login button');
    await homePage.login(testUsername, password);

    // THEN: I should be logged in successfully
    console.log('[THEN] Verifying login success');
    const isLoggedIn = await accountPage.isLoggedIn();
    expect(isLoggedIn).toBe(true);

    // AND: Print account balance post-login
    console.log('[AND] Printing account balance displayed post-login');
    const balances = await accountPage.getAllAccountBalances();

    if (balances.length > 0) {
      console.log('\n  ┌─────────────────────────────────────┐');
      console.log('  │   ACCOUNT BALANCES — NEW USER LOGIN  │');
      console.log('  ├──────────────────┬──────────────────┤');
      console.log('  │ Account Number   │ Balance          │');
      console.log('  ├──────────────────┼──────────────────┤');
      for (const row of balances) {
        console.log(`  │ ${row.account.padEnd(16)} │ ${row.balance.padEnd(16)} │`);
      }
      console.log('  └──────────────────┴──────────────────┘\n');
    } else {
      const balance = await accountPage.getAccountBalance();
      console.log(`\n  💰 Account Balance Post-Login: ${balance}\n`);
    }
  });

  // ───────────────────────────────────────────────────────────
  // SCENARIO 4: Negative — Invalid Login
  // Tags: @login @negative
  // ───────────────────────────────────────────────────────────
  test('@login @negative - Login fails with invalid credentials', async ({
    page,
    homePage,
  }) => {
    // GIVEN: I am on the ParaBank home page
    console.log('\n[GIVEN] I am on the ParaBank home page');
    await homePage.goToHomePage();

    // WHEN: I enter wrong username and password
    console.log('[WHEN] I enter username "wronguser" and password "wrongpass"');
    // AND: I click the login button
    console.log('[AND] I click the login button');
    await homePage.login('wronguser', 'wrongpass');

    // THEN: I should see a login error message
    console.log('[THEN] Verifying login error message is displayed');
    await expect(page.locator('.error, #rightPanel p')).toBeVisible({ timeout: 5000 });
    const errorText = await page.locator('.error, #rightPanel p').textContent();
    console.log(`  ✔ Error message displayed: "${errorText?.trim()}"`);
  });

  // ───────────────────────────────────────────────────────────
  // SCENARIO 5: Negative — Duplicate Username
  // Tags: @signup @negative
  // ───────────────────────────────────────────────────────────
  test('@signup @negative - Registration fails when username already exists', async ({
    page,
    homePage,
    registerPage,
  }) => {
    const duplicateUsername = userData.existingUser.username;

    // Setup: guarantee duplicateUsername exists regardless of server state
    await homePage.goToHomePage();
    await homePage.clickRegister();
    await registerPage.fillRegistrationForm({ ...userData.newUser, username: duplicateUsername });
    await registerPage.clickRegister();

    // GIVEN: I am on the ParaBank home page
    console.log('\n[GIVEN] I am on the ParaBank home page');
    await homePage.goToHomePage();

    // WHEN: I navigate to the registration page
    console.log('[WHEN] I navigate to the registration page');
    await homePage.clickRegister();
    await expect(page).toHaveURL(/register/);

    // AND: I fill in the registration form with the same username again
    console.log(`[AND] I fill in the registration form with existing username "${duplicateUsername}"`);
    await registerPage.fillRegistrationForm({ ...userData.newUser, username: duplicateUsername });

    // AND: I submit the registration form
    console.log('[AND] I submit the registration form');
    await registerPage.clickRegister();

    // THEN: I should see a username already exists error
    console.log('[THEN] Verifying duplicate username error');
    const usernameError = await registerPage.getUsernameError();
    console.log(`  ✔ Username error: "${usernameError}"`);
    expect(usernameError.toLowerCase()).toContain('already');
  });

  // ───────────────────────────────────────────────────────────
  // SCENARIO 6: Negative — Empty Form Submission
  // Tags: @signup @negative
  // ───────────────────────────────────────────────────────────
  test('@signup @negative - Registration fails when required fields are empty', async ({
    page,
    homePage,
    registerPage,
  }) => {
    // GIVEN: I am on the ParaBank home page
    console.log('\n[GIVEN] I am on the ParaBank home page');
    await homePage.goToHomePage();

    // WHEN: I navigate to the registration page
    console.log('[WHEN] I navigate to the registration page');
    await homePage.clickRegister();
    await expect(page).toHaveURL(/register/);

    // AND: I submit the form without filling any fields
    console.log('[AND] I submit the registration form without filling any fields');
    await registerPage.clickRegister();

    // THEN: I should see validation error messages
    console.log('[THEN] Verifying validation error messages are displayed');
    const errors = page.locator('.error, span.error');
    const errorCount = await errors.count();
    console.log(`  ✔ Number of validation errors displayed: ${errorCount}`);
    expect(errorCount).toBeGreaterThan(0);
  });

  // ───────────────────────────────────────────────────────────
  // SCENARIO 7: Logout Flow
  // Tags: @login @smoke
  // ───────────────────────────────────────────────────────────
  test('@login @smoke - Successfully log out after logging in', async ({
    page,
    homePage,
    accountPage,
  }) => {
    const { username, password } = userData.existingUser;

    // GIVEN: I am on the ParaBank home page
    console.log('\n[GIVEN] I am on the ParaBank home page');
    await homePage.goToHomePage();

    // WHEN: I enter username and password and login
    console.log(`[WHEN] I enter username "${username}" and password`);
    console.log('[AND] I click the login button');
    await homePage.login(username, password);

    // THEN: I should be logged in successfully
    console.log('[THEN] Verifying login success');
    const isLoggedIn = await accountPage.isLoggedIn();
    expect(isLoggedIn).toBe(true);
    console.log('  ✔ User is logged in');

    // WHEN: I click the logout button
    console.log('[WHEN] I click the logout button');
    await accountPage.logout();

    // THEN: I should be redirected to the home page
    console.log('[THEN] Verifying redirect to home page after logout');
    await expect(page).toHaveURL(/index|logout/);
    console.log(`  ✔ Redirected to: ${page.url()}`);
  });

});
