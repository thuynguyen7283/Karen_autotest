Feature: Home page
  As a visitor
  I want to open the homepage
  So that I can get started

  Scenario: Open homepage and see Get started
    Given I open the homepage
    When the page is loaded
    Then I should see the "Get started" link
