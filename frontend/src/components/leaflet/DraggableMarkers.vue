<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium">
          Draggable Markers
        </div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <div id="dragMap" style="height:600px;border-radius: 12px">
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
    const draggableMap = L.map('dragMap').setView([48.817152, 2.455], 12);
    const markerLocation = L.marker([48.817152, 2.455], {
      draggable: 'true'
    }).addTo(draggableMap);
    markerLocation.bindPopup("<b>You're here!</b>").openPopup();
    L.tileLayer('https://{s}.tile.osm.org/{z}/{x}/{y}.png', {
      attribution: 'Map data &copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>',
      maxZoom: 18
    }).addTo(draggableMap);
  }
}
</script>

