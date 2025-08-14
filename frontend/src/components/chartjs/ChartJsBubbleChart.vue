<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium">Bubble Chart
          <span class="text-subtitle1 float-right"
                :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">$ 100,000</span>
        </div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <Bubble
        :options="chartConfig"
        :height="400"
        :data="data"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {Bubble} from 'vue-chartjs'
import {Chart as ChartJS, Legend, LinearScale, PointElement, Title, Tooltip} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, PointElement, LinearScale)

export default {
  name: "ChartJsBubbleChart",
  components: {
    Bubble
  },
  data() {
    return {
      data: {
        "animation": {"duration": 10000},
        "datasets": [{
          "label": "Dataset 1",
          "borderColor": "#836af9",
          "backgroundColor": "#836af9",
          "data": [{"x": 20, "y": 74, "r": 10}, {"x": 10, "y": 110, "r": 5}, {"x": 30, "y": 165, "r": 7}, {
            "x": 40,
            "y": 200,
            "r": 20
          }, {"x": 90, "y": 185, "r": 7}, {"x": 50, "y": 240, "r": 7}, {"x": 60, "y": 275, "r": 10}, {
            "x": 70,
            "y": 305,
            "r": 5
          }, {"x": 80, "y": 325, "r": 4}, {"x": 100, "y": 310, "r": 5}, {"x": 110, "y": 240, "r": 5}, {
            "x": 120,
            "y": 270,
            "r": 7
          }, {"x": 130, "y": 300, "r": 6}]
        }, {
          "label": "Dataset 2",
          "borderColor": "#ffe802",
          "backgroundColor": "#ffe802",
          "data": [{"x": 30, "y": 72, "r": 5}, {"x": 40, "y": 110, "r": 7}, {"x": 20, "y": 135, "r": 6}, {
            "x": 10,
            "y": 160,
            "r": 12
          }, {"x": 50, "y": 285, "r": 5}, {"x": 60, "y": 235, "r": 5}, {"x": 70, "y": 275, "r": 7}, {
            "x": 80,
            "y": 290,
            "r": 4
          }, {"x": 90, "y": 250, "r": 10}, {"x": 100, "y": 220, "r": 7}, {"x": 120, "y": 230, "r": 4}, {
            "x": 110,
            "y": 320,
            "r": 15
          }, {"x": 130, "y": 330, "r": 7}]
        }]
      }

    }
  },
  computed: {
    chartConfig() {
      return {
        "responsive": true,
        "maintainAspectRatio": false,
        "scales": {
          "x": {
            "min": 0,
            "max": 140,
            "grid": {"borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.16)", "drawBorder": false, "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.16)"},
            "ticks": {"stepSize": 10, "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.42)"}
          },
          "y": {
            "min": 0,
            "max": 400,
            "grid": {"borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.16)", "drawBorder": false, "color": "rgba(47,43,61,0.16)"},
            "ticks": {"stepSize": 100, "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.42)"}
          }
        },
        "plugins": {"legend": {"display": false}}
      }
    }
  }
}
</script>
