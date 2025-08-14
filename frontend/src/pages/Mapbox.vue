<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-md">
      <div class="col-12">
        <Map/>
      </div>

      <div class="col-12">
        <MapboxMapWithMarker/>
      </div>

      <div class="col-12">
        <MapboxCluster/>
      </div>

      <div class="col-12">
        <MapboxAnimateImage/>
      </div>



    </div>
  </q-page>
</template>
<script>
import Map from "components/mapbox/Mapboxmap.vue";
import MapboxMapWithMarker from "components/mapbox/MapboxmapMarker.vue";
import MapboxCluster from "components/mapbox/MapboxCluster.vue";
import MapboxAnimateImage from "components/mapbox/MapboxAnimateImage.vue";

export default {
  name: "Mapbox",
  components: {MapboxAnimateImage, MapboxCluster, MapboxMapWithMarker, Map}
}
</script>
