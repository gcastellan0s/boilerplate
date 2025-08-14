<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium">
          Mapbox Animated Images
        </div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <div id="map" style="height: 400px;"></div>
    </q-card-section>
  </q-card>
</template>

<script>
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

export default {
  name: 'MapboxAnimateImage',
  data() {
    return {
      map: null,
      currentImage: 0,
      frameCount: 5,
    };
  },
  mounted() {
    mapboxgl.accessToken = '';
    this.map = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/dark-v11',
      maxZoom: 5.99,
      minZoom: 4,
      zoom: 5,
      center: [-75, 44],
    });

    this.map.on('load', () => {
      this.map.addSource('radar', {
        type: 'image',
        url: this.getPath(),
        coordinates: [
          [-80.425, 46.437],
          [-71.516, 46.437],
          [-71.516, 37.936],
          [-80.425, 37.936],
        ],
      });

      this.map.addLayer({
        id: 'radar-layer',
        type: 'raster',
        source: 'radar',
        paint: {
          'raster-fade-duration': 0,
        },
      });

      setInterval(() => {
        this.currentImage = (this.currentImage + 1) % this.frameCount;
        this.map.getSource('radar').updateImage({ url: this.getPath() });
      }, 200);
    });
  },
  methods: {
    getPath() {
      return `https://docs.mapbox.com/mapbox-gl-js/assets/radar${this.currentImage}.gif`;
    },
  },
};
</script>

<style>
#map {
  position: relative;
  width: 100%;
}
</style>
