# debugger Specification

## Purpose
TBD - created by archiving change improve-user-experience. Update Purpose after archive.
## Requirements
### Requirement: Console Panel Display
The system SHALL display a console panel showing elevator and game state.

#### Scenario: Console panel visibility
- **WHEN** the simulation is running
- **THEN** a collapsible console panel SHALL be visible on the right side of the game view
- **AND** the panel SHALL be toggled by a button in the game toolbar

#### Scenario: Console panel sections
- **WHEN** the console panel is expanded
- **THEN** it SHALL display three sections: "电梯状态", "日志", "统计"

### Requirement: Elevator State Monitoring
The system SHALL display real-time state of each elevator.

#### Scenario: Elevator list display
- **WHEN** the console panel is expanded
- **THEN** each elevator SHALL be displayed with its current floor, direction, and load factor
- **AND** the display SHALL update every second

#### Scenario: Elevator details expansion
- **WHEN** user clicks on an elevator entry
- **THEN** expanded details SHALL show destination queue and pressed floors
- **AND** the expanded view SHALL show passenger count and their target floors

#### Scenario: Direction indicator
- **WHEN** an elevator is moving
- **THEN** an arrow icon SHALL indicate the current direction (up/down)
- **AND** the indicator SHALL update in real-time

### Requirement: Game Logging
The system SHALL log significant game events.

#### Scenario: Event logging
- **WHEN** an elevator arrives at a floor
- **THEN** the event SHALL be logged with timestamp and floor number
- **AND** the log entry SHALL indicate passenger boarding/alighting

#### Scenario: Log levels
- **WHEN** events are logged
- **THEN** info events SHALL be shown with white text
- **AND** warning events SHALL be shown with yellow text
- **AND** error events SHALL be shown with red text

#### Scenario: Log filtering
- **WHEN** user clicks a filter button
- **THEN** the log view SHALL show only events matching the selected level
- **AND** available filters SHALL be: all, info, warning, error

### Requirement: Statistics Display
The system SHALL display real-time performance statistics.

#### Scenario: Statistics panel
- **WHEN** the simulation is running
- **THEN** the statistics section SHALL show transported count, average wait time, and max wait time
- **AND** the values SHALL update in real-time

#### Scenario: Per-elevator statistics
- **WHEN** user expands an elevator entry
- **THEN** per-elevator statistics SHALL be displayed including moves count and transported count

