Feature: Preview ready work
  As a developer using Pi
  I want to see what Takt could run without starting a task
  So that I can check the plan before handing work to an agent

  Scenario: A prerequisite comes before a higher-priority task that depends on it
    Given the deployment depends on the database migration
    When the developer runs "/takt"
    Then the preview lists only the database migration
    And both tasks remain open

  Scenario: Previewing a repository without a task ledger
    Given the repository has no task ledger
    When the developer runs "/takt"
    Then Takt reports that no task ledger was found
    And the repository still has no task ledger
