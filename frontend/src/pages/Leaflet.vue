<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-md">
      <div class="col-12">
        <CircleMarketDemo/>
      </div>

      <div class="col-12">
        <MarkerShapes/>
      </div>

      <div class="col-12">
        <DraggableMarkers/>
      </div>

      <div class="col-12">
        <GeoJson/>
      </div>

    </div>
  </q-page>
</template>
<script>
import CircleMarketDemo from "components/leaflet/CircleMarketDemo.vue";
import MarkerShapes from "components/leaflet/MarkerShapes.vue";
import DraggableMarkers from "components/leaflet/DraggableMarkers.vue";
import GeoJson from "components/leaflet/GeoJson.vue";

export default {
  name: "Leaflet",
  components: {GeoJson, DraggableMarkers, MarkerShapes, CircleMarketDemo}
}
</script>
