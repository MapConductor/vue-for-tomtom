# @mapconductor/vue-for-tomtom

TomTom Orbis provider for the MapConductor Vue SDK. The map logic is
`@mapconductor/js-for-tomtom`; this package adds `<TomTomMapView>` /
`<TomTomMapView2D>` (the same Web Mercator map; there is no globe) and
`useTomTomViewState()`.

```vue
<script setup lang="ts">
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import { Marker } from '@mapconductor/js-sdk-vue';
import { TomTomDesign, TomTomMapView, useTomTomViewState } from '@mapconductor/vue-for-tomtom';

const tokyo = createGeoPoint({ latitude: 35.681, longitude: 139.767 });
const state = useTomTomViewState({
  apiKey: import.meta.env.VITE_TOMTOM_API_KEY,
  mapDesignType: TomTomDesign.Standard,
  cameraPosition: createMapCameraPosition({ position: tokyo, zoom: 12 }),
});
</script>

<template>
  <TomTomMapView :state="state" style="height: 400px">
    <Marker :position="tokyo" />
  </TomTomMapView>
</template>
```

No stylesheet import: the TomTom SDK loads the MapLibre CSS from its CDN.
Same props as react-for-tomtom's `TomTomMapView`, except: `class` / `style`
go on the outer element (no `className` / `containerStyle`), callbacks can be
written as `@map-click`, `@camera-move-end`, ..., and the children are the
default slot. A full example is in `../examples/basic`.
