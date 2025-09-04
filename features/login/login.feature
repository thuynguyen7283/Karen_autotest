@login_page
Feature: Login to Admin page

  Scenario: Login with valid username and password
    Given I open the login page
    When I input valid username
    And I input valid password
    And I click on Sign in button
    Then I should be redirected to the dashboard