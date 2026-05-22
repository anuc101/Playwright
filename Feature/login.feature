Feature: Login Functionality
  Scenario: Valid Login
    Given user is on login page
    When user enter valid username "standard_user" and password "secret_sauce"
    Then user should be navigated to inventory page

@validation
  Scenario: Invalid username and password
    Given user is on login page
    When user enter invalid username "standard_use" and password "secret_sauc"
    Then user should get error message

