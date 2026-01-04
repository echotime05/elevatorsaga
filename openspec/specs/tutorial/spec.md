# tutorial Specification

## Purpose
TBD - created by archiving change improve-user-experience. Update Purpose after archive.
## Requirements
### Requirement: Tutorial System
The system SHALL provide an interactive tutorial system for new players.

#### Scenario: Tutorial entry point
- **WHEN** a new player loads the game for the first time
- **THEN** a "开始教程" button SHALL be visible in the game header
- **AND** clicking the button SHALL start the first tutorial step

#### Scenario: Tutorial overlay
- **WHEN** a tutorial is active
- **THEN** an overlay SHALL highlight the relevant game area
- **AND** a tooltip SHALL display the tutorial instruction

#### Scenario: Tutorial navigation
- **WHEN** a tutorial step is active
- **THEN** "上一步" and "下一步" buttons SHALL be available
- **AND** completing a step SHALL automatically show the next step

#### Scenario: Tutorial completion
- **WHEN** all tutorial steps are completed
- **THEN** a completion message SHALL be displayed
- **AND** the tutorial button SHALL be replaced with "重新开始教程"

### Requirement: Tutorial Content - Basics
The system SHALL teach basic elevator control.

#### Scenario: Step 1 - First elevator movement
- **GIVEN** the player starts tutorial
- **WHEN** step 1 is displayed
- **THEN** the instruction SHALL explain how to make the elevator go to floor 0
- **AND** the code example SHALL show `elevator.goToFloor(0)`
- **AND** the player SHALL be prompted to modify their code

#### Scenario: Step 2 - Responding to events
- **GIVEN** the player completed step 1
- **WHEN** step 2 is displayed
- **THEN** the instruction SHALL explain the idle event
- **AND** the code example SHALL show `elevator.on("idle", function() {...})`
- **AND** the player SHALL be prompted to add the event handler

#### Scenario: Step 3 - Floor buttons
- **GIVEN** the player completed step 2
- **WHEN** step 3 is displayed
- **THEN** the instruction SHALL explain floor button events
- **AND** the code example SHALL show `floor.on("up_button_pressed", function() {...})`

### Requirement: Tutorial Content - Advanced
The system SHALL teach advanced optimization techniques.

#### Scenario: Step 4 - Multiple destinations
- **GIVEN** the player completed basic tutorial
- **WHEN** advanced tutorial is started
- **THEN** the instruction SHALL explain destination queue
- **AND** the code example SHALL show how to add multiple destinations

#### Scenario: Step 5 - Load factor
- **GIVEN** the player completed step 4
- **WHEN** step 5 is displayed
- **THEN** the instruction SHALL explain load factor and capacity
- **AND** the code example SHALL show `elevator.loadFactor()`

#### Scenario: Step 6 - Multiple elevators
- **GIVEN** the player completed step 5
- **WHEN** step 6 is displayed
- **THEN** the instruction SHALL explain elevator selection
- **AND** the code example SHALL show how to choose the best elevator

### Requirement: Code Examples Library
The system SHALL provide built-in code examples.

#### Scenario: Examples panel
- **WHEN** user clicks "示例代码" in the header
- **THEN** a panel SHALL display categorized examples
- **AND** categories SHALL include: 入门, 进阶, 算法

#### Scenario: Load example
- **WHEN** user clicks on an example
- **THEN** the code editor SHALL be populated with the example code
- **AND** a description SHALL explain the example's approach

#### Scenario: Example algorithms
- **WHEN** user loads an algorithm example
- **THEN** the example SHALL implement SCAN, LOOK, or other elevator algorithms
- **AND** the code SHALL be well-commented explaining each step

