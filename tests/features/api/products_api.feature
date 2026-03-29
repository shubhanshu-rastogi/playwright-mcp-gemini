Feature: Products API functionality
  
  @api
  Scenario: Get products via API
    Given the products API is available
    When I request all products
    Then the API should return a list of products
