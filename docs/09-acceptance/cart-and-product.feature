Feature: Product Details and Shopping Cart

  @FR-PROD-01 @P1
  Scenario: View product details from catalog
    Given I am on the Toolshop home page "/"
    When I click the first product card
    Then I see the product name, unit price, description, and CO2 rating badge

  @FR-PROD-02 @P2
  Scenario: View product specifications when available
    Given I am on a product detail page with specifications
    Then the specifications table displays spec name, value, and unit

  @FR-PROD-03 @P1 @boundary
  Scenario: Increment and decrement product quantity with stepper
    Given I am on a product detail page with quantity 1
    When I click increase quantity once and decrease quantity once
    Then the quantity returns to 1 and does not go below 1 on another decrease click

  @FR-PROD-04 @P2 @boundary @negative
  Scenario: Prevent invalid zero quantity on product page
    Given I am on a product detail page
    When I enter "0" in the quantity field
    Then adding 0 items to the cart is prevented

  @FR-CART-01 @P1
  Scenario: Add a product to the shopping cart
    Given I am on an in-stock product detail page
    When I click "Add to cart"
    Then the navbar cart badge increments and a confirmation toast appears

  @FR-CART-02 @P1
  Scenario: View cart line items and total on checkout page
    Given I have added a product with quantity 2 to the cart
    When I navigate to "/checkout"
    Then the cart table displays the product name, quantity 2, unit price, and matching total

  @FR-CART-03 @P1
  Scenario: Update item quantity inside the cart
    Given I have 1 item in my cart on "/checkout"
    When I update the item quantity to 3
    Then the line total and overall cart total update to reflect quantity 3

  @FR-CART-04 @P1
  Scenario: Remove item from the cart
    Given I have 1 item in my cart on "/checkout"
    When I click the remove button for that item
    Then the item is removed from the cart table
