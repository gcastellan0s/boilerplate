<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium">
          Mapbox Map with Cluster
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
        <MapboxImage
          id="cat"
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Cat_silhouette.svg/400px-Cat_silhouette.svg.png">
          <MapboxCluster
            data="https://docs.mapbox.com/mapbox-gl-js/assets/earthquakes.geojson"
            unclustered-point-layer-type="symbol"
            :unclustered-point-layout="{
          'icon-image': 'cat',
          'icon-size': 0.1,
        }"
            :unclustered-point-paint="null"/>
        </MapboxImage>

      </MapboxMap>
    </q-card-section>
  </q-card>
</template>

<script>
import 'mapbox-gl/dist/mapbox-gl.css';

export default {
  name: 'MapboxMapWithMarker',
  components: {},
  data() {
    return {
      mapCenter: [0, 0],
    };
  },
}
</script>


