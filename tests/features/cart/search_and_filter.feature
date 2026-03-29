Feature: Search functionality
  
  @ui
  Scenario: Search for a specific product
    Given I am on the home page
    When I search for "Tomato"
    Then the product list should contain "Tomato"
