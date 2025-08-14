<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-lg-8">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">Area Chart</div>
        <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Commercial networks</div>
      </div>
      <div class="col-lg-4">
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
      <VueApexCharts
        type="area"
        height="400"
        :options="chartConfig"
        :series="series"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {defineComponent, ref} from 'vue'

export default defineComponent({
  name: "ApexChartAreaChart",
  setup() {
    return {
      series: [{
        "name": "Visits",
        "data": [100, 120, 90, 170, 130, 160, 140, 240, 220, 180, 270, 280, 375]
      }, {"name": "Clicks", "data": [60, 80, 70, 110, 80, 100, 90, 180, 160, 140, 200, 220, 275]}, {
        "name": "Sales",
        "data": [20, 40, 30, 70, 40, 60, 50, 140, 120, 100, 140, 180, 220]
      }],
      date: ref('2022-06-09')
    }
  },
  computed: {
    chartConfig() {
      return {
        "chart": {"parentHeightOffset": 0, "toolbar": {"show": false}},
        "tooltip": {"shared": false},
        "dataLabels": {"enabled": false},
        "stroke": {"show": false, "curve": "straight"},
        "legend": {
          "position": "top",
          "horizontalAlign": "left",
          "fontSize": "13px",
          "labels": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.78)"},
          "markers": {"offsetY": 1, "offsetX": -3},
          "itemMargin": {"vertical": 3, "horizontal": 10}
        },
        "colors": ["#e0cffe", "#b992fe", "#ab7efd"],
        "fill": {"opacity": 1, "type": "solid"},
        "grid": {"show": true, "borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)", "xaxis": {"lines": {"show": true}}},
        "yaxis": {
          "labels": {
            "style": {
              "colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)",
              "fontSize": "0.8125rem"
            }
          }
        },
        "xaxis": {
          "axisBorder": {"show": false},
          "axisTicks": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"},
          "crosshairs": {"stroke": {"color": "rgba(47,43,61,0.16)"}},
          "labels": {
            "style": {
              "colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)",
              "fontSize": "0.8125rem"
            }
          },
          "categories": ["7/12", "8/12", "9/12", "10/12", "11/12", "12/12", "13/12", "14/12", "15/12", "16/12", "17/12", "18/12", "19/12"],
          "convertedCatToNumeric": true
        }
      }
    }
  }
})
</script>
