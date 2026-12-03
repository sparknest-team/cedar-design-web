## Why

Trigger previously reparsed rendered HTML to locate a reference. Its private server helper also required conditional package resolution in browser builds.

## Changes

Render reference attributes with Vue and expose the reference slot through Tooltip, Popover, Menu and Popconfirm. Remove the trigger/server export and its parser dependency.
