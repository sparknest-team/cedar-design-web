<template>
  <c-tabs
    default-value="overview"
    item-class="custom-tab-content"
    :item-style="{ padding: '16px' }"
    item-wrapper-class="custom-tab-panel"
    :item-wrapper-style="{ border: '1px solid currentColor', borderRadius: '8px' }"
    tab-class="custom-tab-label"
    :tab-style="{ borderRadius: '8px' }"
  >
    <c-tabs-navs :style="{ paddingInline: 0 }">
      <c-tab-nav name="overview" title="Overview" />
      <c-tab-nav name="details" title="Details" />
    </c-tabs-navs>
    <c-tabs-items>
      <c-tab-item name="overview">Set styles for the navigation, content and wrapper.</c-tab-item>
      <c-tab-item name="details"
        >Keep the built-in selected state with a custom class. Styles update reactively.</c-tab-item
      >
    </c-tabs-items>
  </c-tabs>
</template>
