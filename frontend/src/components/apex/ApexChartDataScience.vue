<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-lg-8">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">Data Science</div>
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
        type="bar"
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
  name: "ApexChartDataScience",
  setup() {
    return {
      series: [{"name": "Apple", "data": [90, 120, 55, 100, 80, 125, 175, 70, 88]}, {
        "name": "Samsung",
        "data": [85, 100, 30, 40, 95, 90, 30, 110, 62]
      }],
      date: ref('2022-06-09')
    }
  },
  computed: {

    chartConfig() {
      return {
        "chart": {"offsetX": -10, "stacked": true, "parentHeightOffset": 0, "toolbar": {"show": false}},
        "fill": {"opacity": 1},
        "dataLabels": {"enabled": false},
        "colors": ["#826af9", "#d2b0ff"],
        "legend": {
          "position": "top",
          "horizontalAlign": "left",
          "fontSize": "13px",
          "labels": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.68)"},
          "markers": {"offsetY": 1, "offsetX": -3},
          "itemMargin": {"vertical": 3, "horizontal": 10}
        },
        "stroke": {"show": true, "colors": ["transparent"]},
        "plotOptions": {
          "bar": {
            "columnWidth": "15%",
            "colors": {
              "backgroundBarRadius": 10,
              "backgroundBarColors": ["#f8d3ff", "#f8d3ff", "#f8d3ff", "#f8d3ff", "#f8d3ff"]
            }
          }
        },
        "grid": {"borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)", "xaxis": {"lines": {"show": true}}},
        "yaxis": {"labels": {"style": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)", "fontSize": "0.8125rem"}}},
        "xaxis": {
          "axisBorder": {"show": false},
          "axisTicks": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"},
          "categories": ["7/12", "8/12", "9/12", "10/12", "11/12", "12/12", "13/12", "14/12", "15/12"],
          "crosshairs": {"stroke": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"}},
          "labels": {"style": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)", "fontSize": "0.8125rem"}}
        },
        "responsive": [{"breakpoint": 600, "options": {"plotOptions": {"bar": {"columnWidth": "35%"}}}}]
      }
    }
  }
})
</script>
