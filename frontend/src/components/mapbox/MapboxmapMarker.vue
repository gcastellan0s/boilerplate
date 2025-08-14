<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium">
          Mapbox Map with Marker
        </div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <MapboxMap
        style="height: 400px"
        access-token=""
        map-style="mapbox://styles/mapbox/streets-v11"
        :center="mapCenter"
        :zoom="1">
        <MapboxMarker :lng-lat="[0, 0]" />
      </MapboxMap>
    </q-card-section>
  </q-card>
</template>

<script>
import 'mapbox-gl/dist/mapbox-gl.css';

export default {
  name:'MapboxMapWithMarker',
  components: {},
  data() {
    return {
      mapCenter: [0, 0],
    };
  },
}
</script>


