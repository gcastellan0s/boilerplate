<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">Radar Chart</div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <PolarArea
        :options="chartConfig"
        :height="400"
        :data="data"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {PolarArea} from 'vue-chartjs'
import {ArcElement, Chart as ChartJS, Legend, RadialLinearScale, Title, Tooltip} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, ArcElement, RadialLinearScale)

export default {
  name: "ChartJsPolarAreaChart",
  components: {
    PolarArea
  },
  data() {
    return {
      data: {
        "labels": ["Africa", "Asia", "Europe", "America", "Antarctica", "Australia"],
        "datasets": [{
          "borderWidth": 0,
          "label": "Population (millions)",
          "data": [19, 17.5, 15, 13.5, 11, 9],
          "backgroundColor": ["#836af9", "#ffe802", "#ff8131", "#299aff", "#4f5d70", "#28dac6"]
        }]
      }
    }
  },
  computed: {
    chartConfig() {
      return {
        "responsive": true,
        "maintainAspectRatio": false,
        "animation": {"duration": 500},
        "layout": {"padding": {"top": -5, "bottom": -45}},
        "scales": {"r": {"grid": {"display": false}, "ticks": {"display": false}}},
        "plugins": {
          "legend": {
            "position": "right",
            "labels": {
              "padding": 25,
              "boxWidth": 9,
              "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.68)",
              "usePointStyle": true
            }
          }
        }
      }
    }
  }
}
</script>
