<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-lg-8 col-md-8 col-sm-8 col-xs-8">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">Balance</div>
        <div class="text-subtitle1 " :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">$74,123</div>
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
      <Bar
        :options="chartConfig"
        :height="400"
        :data="data"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {Bar} from 'vue-chartjs'
import {BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Title, Tooltip} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)
export default {
  name: "ChartJsHorizontalBarChart",
  components: {
    Bar
  },
  data() {
    return {
      date: '2022-06-09',
      data: {
        "labels": ["MON", "TUE", "WED ", "THU", "FRI"],
        "datasets": [{
          "maxBarThickness": 15,
          "label": "Market Data",
          "backgroundColor": "#ffbd1f",
          "borderColor": "transparent",
          "data": [710, 350, 580, 460, 120]
        }, {
          "maxBarThickness": 15,
          "backgroundColor": "#26c6da",
          "label": "Personal Data",
          "borderColor": "transparent",
          "data": [430, 590, 510, 240, 360]
        }]
      }

    }
  },
  computed: {
    chartConfig() {
      return {
        "indexAxis": "y",
        "responsive": true,
        "maintainAspectRatio": false,
        "animation": {"duration": 500},
        "elements": {"bar": {"borderRadius": {"topRight": 15, "bottomRight": 15}}},
        "layout": {"padding": {"top": -4}},
        "scales": {
          "x": {
            "min": 0,
            "grid": {"drawTicks": false, "drawBorder": false, "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.16)"},
            "ticks": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.42)"}
          },
          "y": {
            "grid": {"borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.16)", "display": false, "drawBorder": false},
            "ticks": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.42)"}
          }
        },
        "plugins": {"legend": {"align": "end", "position": "top", "labels": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.68)"}}}
      }
    }
  }
}
</script>
