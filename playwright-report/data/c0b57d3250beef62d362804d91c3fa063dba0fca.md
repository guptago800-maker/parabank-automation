# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: parabank.spec.ts >> Feature: ParaBank Sign Up and Sign In Flow >> @signup @negative - Registration fails when username already exists
- Location: tests\specs\parabank.spec.ts:248:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - link:
        - /url: admin.htm
        - img [ref=e4] [cursor=pointer]
      - link "ParaBank":
        - /url: index.htm
        - img "ParaBank" [ref=e5] [cursor=pointer]
      - paragraph [ref=e6]: Experience the difference
    - generic [ref=e7]:
      - list [ref=e8]:
        - listitem [ref=e9]: Solutions
        - listitem [ref=e10]:
          - link "About Us" [ref=e11] [cursor=pointer]:
            - /url: about.htm
        - listitem [ref=e12]:
          - link "Services" [ref=e13] [cursor=pointer]:
            - /url: services.htm
        - listitem [ref=e14]:
          - link "Products" [ref=e15] [cursor=pointer]:
            - /url: http://www.parasoft.com/jsp/products.jsp
        - listitem [ref=e16]:
          - link "Locations" [ref=e17] [cursor=pointer]:
            - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - listitem [ref=e18]:
          - link "Admin Page" [ref=e19] [cursor=pointer]:
            - /url: admin.htm
      - list [ref=e20]:
        - listitem [ref=e21]:
          - link "home" [ref=e22] [cursor=pointer]:
            - /url: index.htm
        - listitem [ref=e23]:
          - link "about" [ref=e24] [cursor=pointer]:
            - /url: about.htm
        - listitem [ref=e25]:
          - link "contact" [ref=e26] [cursor=pointer]:
            - /url: contact.htm
    - generic [ref=e27]:
      - generic [ref=e28]:
        - paragraph [ref=e29]: Welcome Gourav Gupta
        - heading "Account Services" [level=2] [ref=e30]
        - list [ref=e31]:
          - listitem [ref=e32]:
            - link "Open New Account" [ref=e33] [cursor=pointer]:
              - /url: openaccount.htm
          - listitem [ref=e34]:
            - link "Accounts Overview" [ref=e35] [cursor=pointer]:
              - /url: overview.htm
          - listitem [ref=e36]:
            - link "Transfer Funds" [ref=e37] [cursor=pointer]:
              - /url: transfer.htm
          - listitem [ref=e38]:
            - link "Bill Pay" [ref=e39] [cursor=pointer]:
              - /url: billpay.htm
          - listitem [ref=e40]:
            - link "Find Transactions" [ref=e41] [cursor=pointer]:
              - /url: findtrans.htm
          - listitem [ref=e42]:
            - link "Update Contact Info" [ref=e43] [cursor=pointer]:
              - /url: updateprofile.htm
          - listitem [ref=e44]:
            - link "Request Loan" [ref=e45] [cursor=pointer]:
              - /url: requestloan.htm
          - listitem [ref=e46]:
            - link "Log Out" [ref=e47] [cursor=pointer]:
              - /url: logout.htm
      - generic [ref=e48]:
        - heading "Welcome Gourav99" [level=1] [ref=e49]
        - paragraph [ref=e50]: Your account was created successfully. You are now logged in.
  - generic [ref=e52]:
    - list [ref=e53]:
      - listitem [ref=e54]:
        - link "Home" [ref=e55] [cursor=pointer]:
          - /url: index.htm
        - text: "|"
      - listitem [ref=e56]:
        - link "About Us" [ref=e57] [cursor=pointer]:
          - /url: about.htm
        - text: "|"
      - listitem [ref=e58]:
        - link "Services" [ref=e59] [cursor=pointer]:
          - /url: services.htm
        - text: "|"
      - listitem [ref=e60]:
        - link "Products" [ref=e61] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/products.jsp
        - text: "|"
      - listitem [ref=e62]:
        - link "Locations" [ref=e63] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - text: "|"
      - listitem [ref=e64]:
        - link "Forum" [ref=e65] [cursor=pointer]:
          - /url: http://forums.parasoft.com/
        - text: "|"
      - listitem [ref=e66]:
        - link "Site Map" [ref=e67] [cursor=pointer]:
          - /url: sitemap.htm
        - text: "|"
      - listitem [ref=e68]:
        - link "Contact Us" [ref=e69] [cursor=pointer]:
          - /url: contact.htm
    - paragraph [ref=e70]: © Parasoft. All rights reserved.
    - list [ref=e71]:
      - listitem [ref=e72]: "Visit us at:"
      - listitem [ref=e73]:
        - link "www.parasoft.com" [ref=e74] [cursor=pointer]:
          - /url: http://www.parasoft.com/
```

# Test source

```ts
  183 | 
  184 |     // WHEN: Registration auto-logs in — log out first so we can test the login flow
  185 |     console.log('[WHEN] I log out to end the registration session');
  186 |     await accountPage.logout();
  187 | 
  188 |     // AND: I enter username and password
  189 |     console.log(`[AND] I enter username "${testUsername}" and password`);
  190 |     // AND: I click the login button
  191 |     console.log('[AND] I click the login button');
  192 |     await homePage.login(testUsername, password);
  193 | 
  194 |     // THEN: I should be logged in successfully
  195 |     console.log('[THEN] Verifying login success');
  196 |     const isLoggedIn = await accountPage.isLoggedIn();
  197 |     expect(isLoggedIn).toBe(true);
  198 | 
  199 |     // AND: Print account balance post-login
  200 |     console.log('[AND] Printing account balance displayed post-login');
  201 |     const balances = await accountPage.getAllAccountBalances();
  202 | 
  203 |     if (balances.length > 0) {
  204 |       console.log('\n  ┌─────────────────────────────────────┐');
  205 |       console.log('  │   ACCOUNT BALANCES — NEW USER LOGIN  │');
  206 |       console.log('  ├──────────────────┬──────────────────┤');
  207 |       console.log('  │ Account Number   │ Balance          │');
  208 |       console.log('  ├──────────────────┼──────────────────┤');
  209 |       for (const row of balances) {
  210 |         console.log(`  │ ${row.account.padEnd(16)} │ ${row.balance.padEnd(16)} │`);
  211 |       }
  212 |       console.log('  └──────────────────┴──────────────────┘\n');
  213 |     } else {
  214 |       const balance = await accountPage.getAccountBalance();
  215 |       console.log(`\n  💰 Account Balance Post-Login: ${balance}\n`);
  216 |     }
  217 |   });
  218 | 
  219 |   // ───────────────────────────────────────────────────────────
  220 |   // SCENARIO 4: Negative — Invalid Login
  221 |   // Tags: @login @negative
  222 |   // ───────────────────────────────────────────────────────────
  223 |   test('@login @negative - Login fails with invalid credentials', async ({
  224 |     page,
  225 |     homePage,
  226 |   }) => {
  227 |     // GIVEN: I am on the ParaBank home page
  228 |     console.log('\n[GIVEN] I am on the ParaBank home page');
  229 |     await homePage.goToHomePage();
  230 | 
  231 |     // WHEN: I enter wrong username and password
  232 |     console.log('[WHEN] I enter username "wronguser" and password "wrongpass"');
  233 |     // AND: I click the login button
  234 |     console.log('[AND] I click the login button');
  235 |     await homePage.login('wronguser', 'wrongpass');
  236 | 
  237 |     // THEN: I should see a login error message
  238 |     console.log('[THEN] Verifying login error message is displayed');
  239 |     await expect(page.locator('.error, #rightPanel p')).toBeVisible({ timeout: 5000 });
  240 |     const errorText = await page.locator('.error, #rightPanel p').textContent();
  241 |     console.log(`  ✔ Error message displayed: "${errorText?.trim()}"`);
  242 |   });
  243 | 
  244 |   // ───────────────────────────────────────────────────────────
  245 |   // SCENARIO 5: Negative — Duplicate Username
  246 |   // Tags: @signup @negative
  247 |   // ───────────────────────────────────────────────────────────
  248 |   test('@signup @negative - Registration fails when username already exists', async ({
  249 |     page,
  250 |     homePage,
  251 |     registerPage,
  252 |   }) => {
  253 |     // GIVEN: I am on the ParaBank home page
  254 |     console.log('\n[GIVEN] I am on the ParaBank home page');
  255 |     await homePage.goToHomePage();
  256 | 
  257 |     // WHEN: I navigate to the registration page
  258 |     console.log('[WHEN] I navigate to the registration page');
  259 |     await homePage.clickRegister();
  260 |     await expect(page).toHaveURL(/register/);
  261 | 
  262 |     // AND: I fill form with existing username "Gourav99"
  263 |     console.log('[AND] I fill in the registration form with existing username "Gourav99"');
  264 |     await registerPage.fillRegistrationForm({
  265 |       ...userData.newUser,
  266 |       username: 'Gourav99',
  267 |     });
  268 | 
  269 |     // AND: I submit the registration form
  270 |     console.log('[AND] I submit the registration form');
  271 |     await registerPage.clickRegister();
  272 | 
  273 |     // THEN: I should see a username already exists error
  274 |     console.log('[THEN] Verifying duplicate username error');
  275 |     const usernameError = await registerPage.getUsernameError();
  276 |     const pageContent = await page.locator('#rightPanel').textContent();
  277 |     const hasError = usernameError.toLowerCase().includes('already') ||
  278 |       (pageContent?.toLowerCase().includes('already') ?? false) ||
  279 |       (pageContent?.toLowerCase().includes('taken') ?? false) ||
  280 |       (pageContent?.toLowerCase().includes('username') ?? false);
  281 | 
  282 |     console.log(`  ✔ Username error: "${usernameError || pageContent?.trim().slice(0, 80)}"`);
> 283 |     expect(hasError).toBe(true);
      |                      ^ Error: expect(received).toBe(expected) // Object.is equality
  284 |   });
  285 | 
  286 |   // ───────────────────────────────────────────────────────────
  287 |   // SCENARIO 6: Negative — Empty Form Submission
  288 |   // Tags: @signup @negative
  289 |   // ───────────────────────────────────────────────────────────
  290 |   test('@signup @negative - Registration fails when required fields are empty', async ({
  291 |     page,
  292 |     homePage,
  293 |     registerPage,
  294 |   }) => {
  295 |     // GIVEN: I am on the ParaBank home page
  296 |     console.log('\n[GIVEN] I am on the ParaBank home page');
  297 |     await homePage.goToHomePage();
  298 | 
  299 |     // WHEN: I navigate to the registration page
  300 |     console.log('[WHEN] I navigate to the registration page');
  301 |     await homePage.clickRegister();
  302 |     await expect(page).toHaveURL(/register/);
  303 | 
  304 |     // AND: I submit the form without filling any fields
  305 |     console.log('[AND] I submit the registration form without filling any fields');
  306 |     await registerPage.clickRegister();
  307 | 
  308 |     // THEN: I should see validation error messages
  309 |     console.log('[THEN] Verifying validation error messages are displayed');
  310 |     const errors = page.locator('.error, span.error');
  311 |     const errorCount = await errors.count();
  312 |     console.log(`  ✔ Number of validation errors displayed: ${errorCount}`);
  313 |     expect(errorCount).toBeGreaterThan(0);
  314 |   });
  315 | 
  316 |   // ───────────────────────────────────────────────────────────
  317 |   // SCENARIO 7: Logout Flow
  318 |   // Tags: @login @smoke
  319 |   // ───────────────────────────────────────────────────────────
  320 |   test('@login @smoke - Successfully log out after logging in', async ({
  321 |     page,
  322 |     homePage,
  323 |     accountPage,
  324 |   }) => {
  325 |     const { username, password } = userData.existingUser;
  326 | 
  327 |     // GIVEN: I am on the ParaBank home page
  328 |     console.log('\n[GIVEN] I am on the ParaBank home page');
  329 |     await homePage.goToHomePage();
  330 | 
  331 |     // WHEN: I enter username and password and login
  332 |     console.log(`[WHEN] I enter username "${username}" and password`);
  333 |     console.log('[AND] I click the login button');
  334 |     await homePage.login(username, password);
  335 | 
  336 |     // THEN: I should be logged in successfully
  337 |     console.log('[THEN] Verifying login success');
  338 |     const isLoggedIn = await accountPage.isLoggedIn();
  339 |     expect(isLoggedIn).toBe(true);
  340 |     console.log('  ✔ User is logged in');
  341 | 
  342 |     // WHEN: I click the logout button
  343 |     console.log('[WHEN] I click the logout button');
  344 |     await accountPage.logout();
  345 | 
  346 |     // THEN: I should be redirected to the home page
  347 |     console.log('[THEN] Verifying redirect to home page after logout');
  348 |     await expect(page).toHaveURL(/index|logout/);
  349 |     console.log(`  ✔ Redirected to: ${page.url()}`);
  350 |   });
  351 | 
  352 | });
  353 | 
```