## ADDED Requirements

### Requirement: Explicit native reference

Trigger and its Tooltip, Popover, Menu and Popconfirm wrappers SHALL provide a reference slot exposing bindReference.

#### Scenario: Nested trigger button

- WHEN the caller binds a nested native button inside the reference slot
- THEN the server renders semantic attributes on the button and client interactions and focus use that same button.

#### Scenario: Ordinary reference

- WHEN the default slot contains a native element
- THEN Vue renders reference attributes during SSR without parsing HTML.

### Requirement: Authored anchor attributes

The public Trigger API SHALL accept attributes on the native anchor or via bindReference. Semantic overlays SHALL manage their own ARIA contributions and preserve authored descriptions on release.

#### Scenario: External anchor

- WHEN a tooltip closes or moves away from an external button
- THEN the button keeps its authored description IDs.
