<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">Average Skills</div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <Radar
        :options="chartConfig"
        :height="400"
        :data="data"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {Radar} from 'vue-chartjs'
import {Chart as ChartJS, Filler, Legend, LineElement, PointElement, RadialLinearScale, Title, Tooltip} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, PointElement, RadialLinearScale, LineElement, Filler)

export default {
  name: "ChartJsRadarChart",
  components: {
    Radar
  },
  data() {
    return {
      data: {
        "labels": ["STA", "STR", "AGI", "VIT", "CHA", "INT"],
        "datasets": [{
          "fill": true,
          "label": "Donté Panlin",
          "borderColor": "transparent",
          "backgroundColor": "rgba(255,161,161, 0.9)",
          "data": [25, 59, 90, 81, 60, 82],
          "pointBorderColor": "transparent",
          "pointBackgroundColor": "transparent"
        }, {
          "fill": true,
          "label": "Mireska Sunbreeze",
          "borderColor": "transparent",
          "backgroundColor": "rgba(155,136,250, 0.9)",
          "data": [40, 100, 40, 90, 40, 90],
          "pointBorderColor": "transparent",
          "pointBackgroundColor": "transparent"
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
        "layout": {"padding": {"top": -20}},
        "scales": {
          "r": {
            "ticks": {
              "display": false,
              "maxTicksLimit": 1,
              "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)"
            },
            "grid": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"},
            "pointLabels": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)"},
            "angleLines": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"}
          }
        },
        "plugins": {"legend": {"position": "top", "labels": {"padding": 25, "color": "rgba(47,43,61,0.68)"}}}
      }
    }
  }
}
</script>
