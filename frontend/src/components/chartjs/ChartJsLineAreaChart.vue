<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-lg-8 col-md-8 col-sm-8 col-xs-8">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">Data Science</div>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-4 col-xs-4">
        <q-input dense class="float-right" outlined v-model="date" mask="date" :rules="['date']">
          <template v-slot:prepend>
            <q-icon name="event" class="cursor-pointer">
              <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                <q-date v-model="date">
                  <div class="row items-center justify-end">
                    <q-btn v-close-popup label="Close" color="primary" flat/>
                  </div>
                </q-date>
              </q-popup-proxy>
            </q-icon>
          </template>
        </q-input>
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
  name: "ChartJsLineAreaChart",
  components: {
    Line
  },
  data() {
    return {
      date: '2022-06-09',
      data: {
        "labels": ["7/12", "8/12", "9/12", "10/12", "11/12", "12/12", "13/12", "14/12", "15/12", "16/12", "17/12", "18/12", "19/12", "20/12", ""],
        "datasets": [{
          "fill": true,
          "tension": 0,
          "label": "Africa",
          "pointRadius": 0.5,
          "pointHoverRadius": 5,
          "pointStyle": "circle",
          "backgroundColor": "#2c9aff",
          "pointHoverBorderWidth": 5,
          "borderColor": "transparent",
          "pointHoverBorderColor": "#fff",
          "pointBorderColor": "transparent",
          "pointHoverBackgroundColor": "#2c9aff",
          "data": [40, 55, 45, 75, 65, 55, 70, 60, 100, 98, 90, 120, 125, 140, 155]
        }, {
          "fill": true,
          "tension": 0,
          "label": "Asia",
          "pointRadius": 0.5,
          "pointHoverRadius": 5,
          "pointStyle": "circle",
          "pointHoverBorderWidth": 5,
          "borderColor": "transparent",
          "backgroundColor": "#84d0ff",
          "pointHoverBorderColor": "#fff",
          "pointBorderColor": "transparent",
          "pointHoverBackgroundColor": "#84d0ff",
          "data": [70, 85, 75, 150, 100, 140, 110, 105, 160, 150, 125, 190, 200, 240, 275]
        }, {
          "fill": true,
          "tension": 0,
          "label": "Europe",
          "pointRadius": 0.5,
          "pointHoverRadius": 5,
          "pointStyle": "circle",
          "pointHoverBorderWidth": 5,
          "borderColor": "transparent",
          "backgroundColor": "#edf1f4",
          "pointHoverBorderColor": "#fff",
          "pointBorderColor": "transparent",
          "pointHoverBackgroundColor": "#edf1f4",
          "data": [240, 195, 160, 215, 185, 215, 185, 200, 250, 210, 195, 250, 235, 300, 315]
        }]
      }

    }
  },
  computed: {

    chartConfig() {
      return {
        "responsive": true,
        "maintainAspectRatio": false,
        "layout": {"padding": {"top": -20}},
        "scales": {
          "x": {
            "grid": {
              "borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)",
              "color": "transparent"
            },
            "ticks": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)"}
          },
          "y": {
            "min": 0,
            "max": 400,
            "grid": {
              "borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)",
              "color": "transparent"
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
