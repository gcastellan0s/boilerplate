<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium">
          Basic Map
        </div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <div id="map" style="height:600px;border-radius: 12px">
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
    let map = L.map('map').setView([23.80, 90.37], 13);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
  }
}
</script>


