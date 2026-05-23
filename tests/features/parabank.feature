# Feature: ParaBank Account Registration and Login
# Tests the complete sign up and sign in flow on ParaBank

Feature: ParaBank Sign Up and Sign In Flow

  Background:
    Given I am on the ParaBank home page

  # ─────────────────────────────────────────────
  # SCENARIO 1: Successful Registration
  # ─────────────────────────────────────────────
  @signup @smoke
  Scenario: Successfully create a new account with valid details
    When I navigate to the registration page
    And I fill in the registration form with valid details
    And I submit the registration form
    Then I should see a successful registration message
    And the account should be created with username "Gourav99"

  # ─────────────────────────────────────────────
  # SCENARIO 2: Login with registered account
  # ─────────────────────────────────────────────
  @login @smoke
  Scenario: Successfully log in with registered credentials
    When I enter username "Gourav99" and password "Crusher@1999"
    And I click the login button
    Then I should be logged in successfully
    And I should see the account overview page
    And I should print the account balance displayed on the page

  # ─────────────────────────────────────────────
  # SCENARIO 3: Full end-to-end flow
  # ─────────────────────────────────────────────
  @e2e @smoke
  Scenario: Register a new account and immediately log in
    When I navigate to the registration page
    And I fill in the registration form with valid details
    And I submit the registration form
    Then I should see a successful registration message
    When I navigate back to the home page
    And I enter username "Gourav99" and password "Crusher@1999"
    And I click the login button
    Then I should be logged in successfully
    And I should print the account balance displayed on the page

  # ─────────────────────────────────────────────
  # SCENARIO 4: Login with invalid credentials
  # ─────────────────────────────────────────────
  @login @negative
  Scenario: Login fails with invalid credentials
    When I enter username "wronguser" and password "wrongpass"
    And I click the login button
    Then I should see a login error message

  # ─────────────────────────────────────────────
  # SCENARIO 5: Registration with duplicate username
  # ─────────────────────────────────────────────
  @signup @negative
  Scenario: Registration fails when username already exists
    When I navigate to the registration page
    And I fill in the registration form with username "Gourav99" that already exists
    And I submit the registration form
    Then I should see a username already exists error

  # ─────────────────────────────────────────────
  # SCENARIO 6: Registration with empty fields
  # ─────────────────────────────────────────────
  @signup @negative
  Scenario: Registration fails when required fields are empty
    When I navigate to the registration page
    And I submit the registration form without filling any fields
    Then I should see validation error messages

  # ─────────────────────────────────────────────
  # SCENARIO 7: Logout after login
  # ─────────────────────────────────────────────
  @login @smoke
  Scenario: Successfully log out after logging in
    When I enter username "Gourav99" and password "Crusher@1999"
    And I click the login button
    Then I should be logged in successfully
    When I click the logout button
    Then I should be redirected to the home page
