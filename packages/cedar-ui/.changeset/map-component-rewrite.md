---
'@cedarjs/ui': minor
---

Map component complete rewrite with new architecture:

**Breaking changes:**
- `mapType` + `isInternational` → single `vendor` enum (`'amap'|'qqmap'|'google'|'bmapgl'`)
- `geocoderHandler` / `geocoderUrl` / `enableGisSearch` / `fetch` → `geocoder` and `search` object configs
- `v-model` now pure emit (no props mutation)
- `loading:address` / `loaded:address` → `geocoding` / `geocoded` events
- `driver` prop removed
- `basePath` default value removed

**New features:**
- `province` field added to PoiKeys (9 standard fields)
- Layer components: `MapMarker`, `MapPolyline`, `MapPolygon`, `MapInfoWindow`
- `MapProvider` with three-channel key injection (`apiPromise` > prop > `initCedarMap()` global)
- Composables: `useMap()`, `useMapStatus()`, `useMapEventBridge()`, `useMapContext()`
- Engine status exposure: `status-change` event + `error` slot for degraded UI
- Camera diff for controlled mode (diff-then-apply, no gesture conflict)
- Engine: `@nexivo/map-core@0.2.0` (SDK state machine + event protocol with `once()` → Promise)
- Glassmorphism UI: frosted glass surfaces for POI card, search panel, tips bar, locate button
