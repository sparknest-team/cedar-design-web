---
'@cedar-design/ui-vue': major
---

Use the grouped calendar and time views for date ranges when grouping is omitted. The shared footer switches between the calendars and time columns. Time columns use overlay scrollbars to keep their width stable on hover.

DateRange and TimeRange share the time columns, overlay scrollbars and endpoint headings. Each heading displays its selected time in the configured format. Select an endpoint by its heading or a time option. Only the active heading is highlighted. Remove the obsolete four-cell range footer and its view-tab styles.

In endpoint mode, DateRange and TimeRange use an underlined two-button switch with the value under each label. The single wheel panel displays the columns directly below the switch.

In two-calendar mode, Now orders a reversed editable range using the configured exchange-time policy before confirmation.

The date entry no longer exports DateValue, DateRules, DateChangeArgs or DateShortcut. Use the corresponding DateProps properties and component event signatures. For date ranges, use DateRangeProps['type'], DateRangePickerProps and DateRangeProps['popupProps'] to derive the field type, panel options and popup options.
