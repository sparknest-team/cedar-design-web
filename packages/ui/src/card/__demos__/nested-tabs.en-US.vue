<script setup lang="ts">
const rows = [
  ['2025 Q4', '26.25', '+64.2%', '26.5%', '-0.03'],
  ['2026 Q1', '18.12', '-31.0%', '24.6%', '0.82'],
  ['2026 Q2', '16.77', '-7.4%', '25.1%', '-0.12'],
]
const columns = [
  { title: 'Quarter', dataIndex: 'quarter', width: 120 },
  { title: 'Revenue(hundred million)', dataIndex: 'revenue', width: 100 },
  { title: 'Quarter-over-quarter', dataIndex: 'growth', width: 100 },
  { title: 'Gross margin', dataIndex: 'margin', width: 100 },
  { title: 'Net profit(hundred million)', dataIndex: 'profit', width: 100 },
]
const data = rows.map(([quarter, revenue, growth, margin, profit]) => ({
  key: quarter,
  quarter,
  revenue,
  growth,
  margin,
  profit,
}))
</script>

<template>
  <c-card title="Third-quarter outlook" :heading-level="2" class="nested-card-demo" :elevation="false">
    <template #title-action><span class="report-date">2026-08</span></template>
    <c-tabs default-value="performance" :item-style="{ padding: '16px 0 0' }" tab-list-aria-label="Analysis dimension">
      <c-tab-pane name="industry" title="Supply chain">
        <c-section title="Supply chain trends" size="sm" :heading-level="3">
          <c-space direction="column" size="lg" align="stretch">
            <c-section title="Upstream · Raw materials" size="sm" :heading-level="4" variant="plain" show-marker>
              <p>Track changes in copper, steel and plastic costs.</p>
            </c-section>
            <c-section title="Downstream · Retail channels" size="sm" :heading-level="4" variant="plain" show-marker>
              <p>Track inventory, promotions and new product sales.</p>
            </c-section>
          </c-space>
        </c-section>
      </c-tab-pane>
      <c-tab-pane name="performance" title="Performance">
        <c-space direction="column" size="lg" align="stretch">
          <c-section title="Quarterly figures from cumulative totals)" size="sm" :heading-level="3">
            <c-table :columns="columns" :data="data" :pagination="false" />
            <p class="report-note">Sample data · Unit: CNY 100 million</p>
          </c-section>
          <c-section title="Business summary" size="sm" :heading-level="3">
            <p>Quarterly revenue 16.77 hundred million yuan, gross margin 25.1%.</p>
          </c-section>
        </c-space>
      </c-tab-pane>
      <c-tab-pane name="capital" title="Holdings and flows">
        <c-section title="Fund flows" size="sm" :heading-level="3"
          >Institutional holdings are not yet available for this period.</c-section
        >
      </c-tab-pane>
      <c-tab-pane name="technical" title="Technology">
        <c-section title="Technical analysis" size="sm" :heading-level="3">No technical analysis data.</c-section>
      </c-tab-pane>
    </c-tabs>
  </c-card>
</template>

<style scoped>
.nested-card-demo {
  inline-size: 100%;
  min-inline-size: 0;
}
.report-date {
  white-space: nowrap;
  font-size: 12px;
}
.report-note {
  margin-block-start: 8px;
}
p {
  margin: 0;
}
</style>
