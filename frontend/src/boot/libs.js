import {defineBoot} from '#q-app/wrappers'
import {Icon} from '@iconify/vue';
import draggable from 'vuedraggable'
import VueApexCharts from 'vue3-apexcharts'
import { MapboxMap, MapboxMarker, MapboxLayer, MapboxImages, MapboxCluster } from '@studiometa/vue-mapbox-gl';

export default defineBoot(({app}) => {
  app.component("VueApexCharts", VueApexCharts)
  app.component('Icon', Icon)
  app.component('draggable', draggable)
  app.component('MapboxMap', MapboxMap)
  app.component('MapboxMarker', MapboxMarker)
  app.component('MapboxLayer', MapboxLayer)

  app.component('MapboxImages', MapboxImages)
  app.component('MapboxCluster', MapboxCluster)
})
