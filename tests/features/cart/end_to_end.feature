Feature: Complete End-To-End Checkout Flow

  @ui @e2e
  Scenario: Add product to cart and verify successful order placement
    Given I am on the home page
    When I add product "Brocolli" to the cart
    And I proceed from cart to final checkout
    And I select country "India", agree to terms and place my order
    Then the order should be placed successfully with a confirmation message
