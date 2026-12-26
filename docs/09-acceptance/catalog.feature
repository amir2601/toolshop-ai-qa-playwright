Feature: Product Catalog, Search, Filter and Sort

  @FR-CAT-01 @P1
  Scenario: Display paginated product catalog on home page
    Given I open the Toolshop home page "/"
    When the product list finishes loading
    Then 9 product cards are displayed with name and price

  @FR-CAT-02 @P1
  Scenario: Search products by valid keyword
    Given I am on the Toolshop home page "/"
    When I search for "Pliers"
    Then displayed products match "Pliers"

  @FR-CAT-03 @P2 @negative
  Scenario: Display empty state when search has no matches
    Given I am on the Toolshop home page "/"
    When I search for "xyznonexistent999"
    Then 0 product cards are shown
    And I see "There are no products found."

  @FR-CAT-04 @P2
  Scenario: Reset search restores default catalog
    Given I searched for "Pliers" on "/"
    When I click the search reset button
    Then the search input is cleared and the full paginated catalog is restored

  @FR-CAT-05 @P1
  Scenario: Filter catalog by category checkbox
    Given I am on the Toolshop home page "/"
    When I select a category filter checkbox
    Then the displayed products belong to the selected category

  @FR-CAT-06 @P2
  Scenario: Filter catalog by brand checkbox
    Given I am on the Toolshop home page "/"
    When I select a brand filter checkbox
    Then the displayed products belong to the selected brand

  @FR-CAT-07 @P2
  Scenario: Sort catalog products by price low to high
    Given I am on the Toolshop home page "/"
    When I select "Price (Low - High)" in the sort dropdown
    Then the product prices are ordered in non-decreasing order

  @FR-CAT-08 @P2
  Scenario: Navigate to category page from top navigation
    Given I am on the Toolshop home page "/"
    When I click "Hand Tools" in the Categories menu
    Then the URL changes to "/category/hand-tools" and hand tools are displayed
