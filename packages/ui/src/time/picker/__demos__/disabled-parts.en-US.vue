<template>
  <p>
    12 hour display. The disabled callback always uses 0–23 hours. In the afternoon 1 disabled in the morning. In the
    afternoon 2 at interval 30 Disabled minutes.
  </p>
  <c-time-picker
    default-value="02:20:00 pm"
    format="hh:mm:ss a"
    use12-hours
    :disabled-hours="() => [0, 13]"
    :disabled-minutes="(hour) => (hour === 14 ? [30] : [])"
    :disabled-seconds="(hour, minute) => (hour === 14 && minute === 20 ? [15, 30, 45] : [])"
  />
</template>
