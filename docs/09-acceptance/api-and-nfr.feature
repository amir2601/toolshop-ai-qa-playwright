Feature: API Contract, Data Isolation, Accessibility and Performance

  @API-10 @NFR-05 @P1 @security
  Scenario: Enforce cross-user data isolation between User A and User B
    Given User A and User B are two distinct registered customers
    And User A has created an invoice
    When User B requests User A's invoice or profile by ID
    Then the API denies access with HTTP 403 or 404

  @NFR-06 @P2 @a11y
  Scenario: Core pages pass axe-core critical accessibility checks
    Given I open "/", "/auth/login", and "/contact"
    When I run an axe-core accessibility scan on each page
    Then 0 critical accessibility violations are reported

  @NFR-01 @NFR-02 @P2 @performance
  Scenario: Catalog page load and search API meet latency budgets
    When I load "/" and query GET /products/search?q=pliers
    Then the catalog renders within 3000 ms and the search API responds within 1500 ms
