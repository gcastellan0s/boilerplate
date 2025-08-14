<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium">
          Marker Shapes
        </div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <div id="shapeMap" style="height:600px;border-radius: 12px">
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  components: {},
  data() {
    return {
      zoom: 2,
    };
  },
  mounted() {
    const markerMap = L.map('shapeMap').setView([51.5, -0.09], 12);
    const marker = L.marker([51.5, -0.09]).addTo(markerMap);
    console.log(marker)
    const circle = L.circle([51.508, -0.11], {
      color: 'red',
      fillColor: '#f03',
      fillOpacity: 0.5,
      radius: 500
    }).addTo(markerMap);
    console.log(circle)
    const polygon = L.polygon([
      [51.509, -0.08],
      [51.503, -0.06],
      [51.51, -0.047]
    ]).addTo(markerMap);
    console.log(polygon)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(markerMap);
  }
}
</script>


