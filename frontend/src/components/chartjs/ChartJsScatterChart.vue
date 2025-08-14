<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-lg-12">
        <div class="text-h6 text-weight-medium">New Product Data
        </div>
        <q-btn-toggle
          v-model="filter" no-caps color="primary" outline
          toggle-color="grey-8"
          class="float-right no-shadow card_style"
          :options="[
            {label: 'Daily', value: 'Daily'},
            {label: 'Monthly', value: 'Monthly'},
            {label: 'Yearly', value: 'Yearly'}
          ]"
        />
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <Scatter
        :options="chartConfig"
        :height="400"
        :data="data"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {Scatter} from 'vue-chartjs'
import {CategoryScale, Chart as ChartJS, Legend, LineElement, LinearScale, PointElement, Title, Tooltip} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, PointElement, LineElement, CategoryScale, LinearScale)

export default {
  name: "ChartJsScatterChart",
  components: {
    Scatter
  },
  data() {
    return {
      filter: 'Daily',
      data: {
        "datasets": [{
          "pointRadius": 5,
          "label": "iPhone",
          "pointBorderWidth": 2,
          "backgroundColor": "#836af9",
          "pointHoverBorderWidth": 2,
          "borderColor": "transparent",
          "data": [{"x": 72, "y": 225}, {"x": 81, "y": 270}, {"x": 90, "y": 230}, {"x": 103, "y": 305}, {
            "x": 103,
            "y": 245
          }, {"x": 108, "y": 275}, {"x": 110, "y": 290}, {"x": 111, "y": 315}, {"x": 109, "y": 350}, {
            "x": 116,
            "y": 340
          }, {"x": 113, "y": 260}, {"x": 117, "y": 275}, {"x": 117, "y": 295}, {"x": 126, "y": 280}, {
            "x": 127,
            "y": 340
          }, {"x": 133, "y": 330}]
        }, {
          "pointRadius": 5,
          "pointBorderWidth": 2,
          "label": "Samsung Note",
          "backgroundColor": "#ff9f43",
          "pointHoverBorderWidth": 2,
          "borderColor": "transparent",
          "data": [{"x": 13, "y": 95}, {"x": 22, "y": 105}, {"x": 17, "y": 115}, {"x": 19, "y": 130}, {
            "x": 21,
            "y": 125
          }, {"x": 35, "y": 125}, {"x": 13, "y": 155}, {"x": 21, "y": 165}, {"x": 25, "y": 155}, {
            "x": 18,
            "y": 190
          }, {"x": 26, "y": 180}, {"x": 43, "y": 180}, {"x": 53, "y": 202}, {"x": 61, "y": 165}, {"x": 67, "y": 225}]
        }, {
          "pointRadius": 5,
          "label": "OnePlus",
          "pointBorderWidth": 2,
          "backgroundColor": "#28c76f",
          "pointHoverBorderWidth": 2,
          "borderColor": "transparent",
          "data": [{"x": 70, "y": 195}, {"x": 72, "y": 270}, {"x": 98, "y": 255}, {"x": 100, "y": 215}, {
            "x": 87,
            "y": 240
          }, {"x": 94, "y": 280}, {"x": 99, "y": 300}, {"x": 102, "y": 290}, {"x": 110, "y": 275}, {
            "x": 111,
            "y": 250
          }, {"x": 94, "y": 280}, {"x": 92, "y": 340}, {"x": 100, "y": 335}, {"x": 108, "y": 330}]
        }]
      }


    }
  },
  computed: {
    chartConfig() {
      return {
        "responsive": true,
        "maintainAspectRatio": false,
        "animation": {"duration": 800},
        "layout": {"padding": {"top": -20}},
        "scales": {
          "x": {
            "min": 0,
            "max": 140,
            "grid": {
              "borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)",
              "drawTicks": false,
              "drawBorder": false,
              "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"
            },
            "ticks": {"stepSize": 10, "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)"}
          },
          "y": {
            "min": 0,
            "max": 400,
            "grid": {
              "borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)",
              "drawTicks": false,
              "drawBorder": false,
              "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"
            },
            "ticks": {
              "stepSize": 100,
              "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)"
            }
          }
        },
        "plugins": {
          "legend": {
            "align": "start",
            "position": "top",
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
