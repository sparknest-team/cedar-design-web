## ADDED Requirements

### Requirement: Range editor grouping

Range fields and standalone range pickers SHALL accept `endpoint` and `part` as the values of `range-grouping`.

#### Scenario: Endpoint grouping

- WHEN the user activates an endpoint summary
- THEN the panel edits that endpoint and retains the other endpoint.

#### Scenario: Shared calendar

- WHEN the user picks a start date and then an earlier end date on the shared calendar
- THEN the editor orders the dates and retains each endpoint’s clock by default.

#### Scenario: Paired time columns

- WHEN a time range uses part grouping
- THEN both endpoints have editable time columns in one panel.

#### Scenario: Changing the view

- WHEN the user activates the clock or calendar control below a date-time range
- THEN the panel changes view and retains the draft. Selecting an endpoint at the top preserves the view.

#### Scenario: Quarter range

- WHEN Cedar displays a date range with part grouping or a date-only range with grouping omitted
- THEN it shows two calendar panels, including two year panels for quarter precision.
- WHEN Cedar uses endpoint grouping
- THEN one calendar edits the active endpoint and supports navigation in both directions.
- WHEN the precision is quarter and grouping is part
- THEN both year panels display Q1 through Q4 and share the selection. The first selection starts the range and the second completes it, including after navigating to another year. Endpoint grouping edits only the active quarter.

#### Scenario: Default range grouping

- WHEN a date, quarter, date-time or time range field or standalone picker omits `range-grouping`
- THEN it uses `part` and presents the shared range editor without an endpoint switcher.
- WHEN `range-grouping` is `endpoint`
- THEN its top switcher selects which endpoint to edit.
