Feature: Checkout functionality
  
  @ui @regression
  Scenario: Simple add and checkout flow
    Given I am on the home page
    When I add product "Brocolli" to the cart
    And I proceed to checkout
    Then I should be able to select country "India" and place order
