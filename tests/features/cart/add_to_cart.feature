Feature: Add to Cart functionality

  @ui @smoke
  Scenario: Add a single product to the cart
    Given I am on the home page
    When I add product "Brocolli" to the cart
    Then the cart should contain "Brocolli" with quantity 1
