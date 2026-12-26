Feature: Checkout, Invoicing, Favorites and Contact

  @FR-CHK-01 @FR-CHK-03 @P1 @e2e
  Scenario: Authenticated customer completes full checkout journey
    Given I am logged in as a registered customer with an item in my cart
    When I proceed through checkout, confirm billing address, and select "Cash on Delivery"
    Then the order succeeds and displays an invoice number

  @FR-CHK-02 @P1 @negative
  Scenario: Block checkout when required billing address fields are empty
    Given I am on the billing address step of "/checkout"
    When I clear the street field and attempt to proceed
    Then progression to payment is blocked

  @FR-CHK-04 @P2
  Scenario: Guest checkout creates an invoice via API
    Given a guest cart contains at least 1 product
    When a guest invoice is submitted to POST /invoices/guest
    Then HTTP 201 is returned with an invoice_number

  @FR-CHK-05 @P2
  Scenario: Download invoice PDF for a completed order
    Given an authenticated customer has a completed invoice
    When the invoice PDF download endpoint is called
    Then a valid PDF response is returned

  @FR-ACC-01 @FR-ACC-03 @P2
  Scenario: Add and remove a product in customer favorites
    Given I am logged in as a customer
    When I add a product to favorites and then remove it on "/account/favorites"
    Then the favorite is saved and subsequently deleted cleanly

  @FR-ACC-02 @P2 @negative @security
  Scenario: Guest cannot add a product to favorites
    Given I am an unauthenticated guest
    When I click "Add to favorites" on a product page
    Then an unauthorized error message is displayed

  @FR-ACC-04 @P1
  Scenario: View customer order history
    Given I am logged in as a customer who has placed an order
    When I navigate to "/account/invoices"
    Then my invoice number is listed in the order history table

  @FR-ACC-06 @P1
  Scenario: Submit contact form with valid details and 50+ char message
    Given I am on "/contact"
    When I fill valid name, email, subject, and a 60-character message and submit
    Then the contact message is accepted and a confirmation alert appears

  @FR-ACC-07 @P2 @boundary @negative
  Scenario: Reject contact form when message is under 50 characters
    Given I am on "/contact"
    When I enter a 10-character message and click Send
    Then I see "Message must be minimal 50 characters"
