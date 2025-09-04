@dashboard_commission
Feature: Check commission on dashboard

  Background:
    Given I open the login page
    When I input valid username
    And I input valid password
    And I click on Sign in button

  Scenario: View commission of the current month
    Then I should see the commission value for the current month

