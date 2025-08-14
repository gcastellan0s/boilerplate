<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Statistics</div>
        <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Commercial networks and
          enterprises
        </div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <Line
        :options="chartConfig"
        :height="400"
        :data="data"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {Line} from 'vue-chartjs'
import {CategoryScale, Chart as ChartJS, Legend, LineElement, LinearScale, PointElement, Title, Tooltip} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, LineElement, LinearScale, PointElement, CategoryScale)
export default {
  name: "ChartJsLineChart",
  components: {
    Line
  },
  data() {
    return {
      data: {
        "labels": [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140],
        "datasets": [{
          "fill": false,
          "tension": 0.5,
          "pointRadius": 1,
          "label": "Europe",
          "pointHoverRadius": 5,
          "pointStyle": "circle",
          "borderColor": "#836af9",
          "backgroundColor": "#836af9",
          "pointHoverBorderWidth": 5,
          "pointHoverBorderColor": "#fff",
          "pointBorderColor": "transparent",
          "pointHoverBackgroundColor": "#836af9",
          "data": [80, 150, 180, 270, 210, 160, 160, 202, 265, 210, 270, 255, 290, 360, 375]
        }, {
          "fill": false,
          "tension": 0.5,
          "label": "Asia",
          "pointRadius": 1,
          "pointHoverRadius": 5,
          "pointStyle": "circle",
          "borderColor": "#ffbd1f",
          "backgroundColor": "#ffbd1f",
          "pointHoverBorderWidth": 5,
          "pointHoverBorderColor": "#fff",
          "pointBorderColor": "transparent",
          "pointHoverBackgroundColor": "#ffbd1f",
          "data": [80, 125, 105, 130, 215, 195, 140, 160, 230, 300, 220, 170, 210, 200, 280]
        }, {
          "fill": false,
          "tension": 0.5,
          "pointRadius": 1,
          "label": "Africa",
          "pointHoverRadius": 5,
          "pointStyle": "circle",
          "borderColor": "#ffe802",
          "backgroundColor": "#ffe802",
          "pointHoverBorderWidth": 5,
          "pointHoverBorderColor": "#fff",
          "pointBorderColor": "transparent",
          "pointHoverBackgroundColor": "#ffe802",
          "data": [80, 99, 82, 90, 115, 115, 74, 75, 130, 155, 125, 90, 140, 130, 180]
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
            "ticks": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)"},
            "grid": {
              "borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)",
              "drawBorder": false,
              "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"
            }
          },
          "y": {
            "min": 0,
            "max": 400,
            "ticks": {
              "stepSize": 100,
              "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)"
            },
            "grid": {
              "borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)",
              "drawBorder": false,
              "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"
            }
          }
        },
        "plugins": {
          "legend": {
            "align": "end",
            "position": "top",
            "labels": {
              "padding": 25,
              "boxWidth": 10,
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
