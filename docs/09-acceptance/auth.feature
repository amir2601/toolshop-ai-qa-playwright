Feature: Authentication and Registration

  @FR-AUTH-01 @P1
  Scenario: Register a new customer with valid details
    Given I am on the registration page "/auth/register"
    When I submit valid customer details with a unique email and valid password
    Then the registration request returns HTTP 201
    And I am redirected to "/auth/login"

  @FR-AUTH-02 @P1 @negative
  Scenario: Reject registration with an already registered email
    Given an account already exists for a customer email
    When I submit the registration form using that same email
    Then registration fails with HTTP 422
    And an error message indicates the email is already in use

  @FR-AUTH-03 @P1 @negative
  Scenario: Block registration when required fields are empty
    Given I am on the registration page "/auth/register"
    When I click the register button without filling any fields
    Then field-level validation errors are displayed for all required fields

  @FR-AUTH-04 @P2 @boundary
  Scenario: Reject weak password during registration
    Given I am on the registration page "/auth/register"
    When I enter a password of 3 characters and submit
    Then a password validation error is displayed

  @FR-AUTH-05 @P1
  Scenario: Log in with valid customer credentials
    Given a registered customer account exists
    When I enter the valid email and password on "/auth/login" and submit
    Then the API returns HTTP 200 with an access_token
    And I am navigated to "/account"

  @FR-AUTH-06 @P1 @negative
  Scenario: Reject login with invalid credentials
    Given I am on the login page "/auth/login"
    When I enter "invalid@example.com" and "wrongpass123" and submit
    Then I see the error message "Invalid email or password"

  @FR-AUTH-07 @P2 @negative
  Scenario: Display required-field errors on empty login submit
    Given I am on the login page "/auth/login"
    When I click login with empty email and password fields
    Then I see "Email is required" and "Password is required"

  @FR-AUTH-08 @P2
  Scenario: Request password reset for a registered email
    Given I am on "/auth/forgot-password"
    When I submit a registered email address
    Then the forgot-password endpoint returns a confirmation response

  @FR-AUTH-09 @P1
  Scenario: Sign out invalidates the active session
    Given I am logged in as a customer
    When I sign out
    Then my session token is cleared and subsequent "/users/me" calls return 401

  @FR-AUTH-10 @P1 @security
  Scenario: Redirect unauthenticated user from protected account page
    Given I am a guest without an auth token
    When I navigate directly to "/account"
    Then I am redirected to "/auth/login"
