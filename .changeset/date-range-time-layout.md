---
'@cedar-design/ui-vue': patch
---

Use the grouped calendar and time views for date ranges when grouping is omitted. The shared footer switches between the calendars and time columns. Time columns use overlay scrollbars to keep their width stable on hover.

DateRange and TimeRange share the time columns, overlay scrollbars and endpoint headings. Each heading displays its selected time in the configured format. Select an endpoint by its heading or a time option. Only the active heading is highlighted. Remove the obsolete four-cell range footer and its view-tab styles.

In endpoint mode, DateRange and TimeRange use an underlined two-button switch with the value under each label. The single wheel panel displays the columns directly below the switch.

In two-calendar mode, Now orders a reversed editable range using the configured exchange-time policy before confirmation.

Show the localized Select time or Select date label beside the view switch icon.
