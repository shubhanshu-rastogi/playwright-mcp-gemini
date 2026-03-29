Feature: Cart API functionality
  
  @api @smoke
  Scenario: Add product to cart via API
    Given a clean cart via API
    When I add product "1" to the cart via API
    Then the cart API should return the product with correct quantity
