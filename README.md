# ParaBank Automation Framework

**Playwright + TypeScript | BDD + POM**
Automation framework for the ParaBank sign-up and sign-in flow.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Playwright | Browser automation |
| TypeScript | Language |
| BDD (Given/When/Then) | Test structure |
| Page Object Model | Code architecture |
| Allure / HTML Report | Test reporting |

---

## Project Structure

```
parabank-automation/
├── playwright.config.ts          ← Central config
├── package.json
├── tsconfig.json
├── src/
│   ├── pages/
│   │   ├── BasePage.ts           ← Base POM class
│   │   ├── HomePage.ts           ← Home + Login page POM
│   │   ├── RegisterPage.ts       ← Register page POM
│   │   └── AccountPage.ts        ← Post-login dashboard POM
│   ├── fixtures/
│   │   └── pageFixtures.ts       ← Custom Playwright fixtures
│   └── test-data/
│       └── user.json             ← Test data (credentials, user info)
└── tests/
    ├── features/
    │   └── parabank.feature      ← BDD feature file (Gherkin)
    └── specs/
        └── parabank.spec.ts      ← Playwright test implementation
```

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers
npx playwright install chromium

# 3. Run all tests
npx playwright test

# 4. Run headed (see browser)
npx playwright test --headed

# 5. View HTML report
npx playwright show-report
```

---

## Test Scenarios

| # | Scenario | Tag | Type |
|---|---|---|---|
| 1 | Successful account registration | @signup @smoke | Positive |
| 2 | Login with registered credentials + print balance | @login @smoke | Positive |
| 3 | Full E2E — register → login → print balance | @e2e @smoke | E2E |
| 4 | Login fails with invalid credentials | @login @negative | Negative |
| 5 | Registration fails — duplicate username | @signup @negative | Negative |
| 6 | Registration fails — empty fields | @signup @negative | Negative |
| 7 | Logout after login | @login @smoke | Positive |

---

## Run Specific Tags

```bash
# Run only smoke tests
npx playwright test --grep @smoke

# Run only signup tests
npx playwright test --grep @signup

# Run only negative tests
npx playwright test --grep @negative

# Run full E2E test
npx playwright test --grep @e2e
```

---

## Test Credentials

| Field | Value |
|---|---|
| Username | Gourav99 |
| Password | Crusher@1999 |

---

## Key Design Decisions

1. **BDD Structure** — Every test uses Given/When/Then with `console.log` labels so execution reads like a specification
2. **POM** — All selectors live in page classes. Tests never contain raw CSS/XPath selectors
3. **Fixtures** — Page objects are injected via typed Playwright fixtures — no `new Page()` in test files
4. **Unique username per run** — Registration tests use `uniqueUsername()` to avoid duplicate conflicts on repeat runs
5. **Balance logging** — Post-login balance is printed as a formatted table to the console
