<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <span class="text-h6 text-weight-medium"
              :class="$q.dark.isActive ? 'dark_text' : ''">New Technologies Data</span>
        <q-btn-toggle
          v-model="filter" no-caps
          toggle-color="primary"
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
      <VueApexCharts
        type="scatter"
        height="400"
        :options="scatterChartConfig"
        :series="series"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {defineComponent, ref} from 'vue'

export default defineComponent({
  name: "ApexChartNewTechnologiesData",
  setup() {
    return {
      series: [{
        "name": "Angular",
        "data": [{"x": 5.4, "y": 170}, {"x": 5.4, "y": 100}, {"x": 6.3, "y": 170}, {"x": 5.7, "y": 140}, {
          "x": 5.9,
          "y": 130
        }, {"x": 7, "y": 150}, {"x": 8, "y": 120}, {"x": 9, "y": 170}, {"x": 10, "y": 190}, {
          "x": 11,
          "y": 220
        }, {"x": 12, "y": 170}, {"x": 13, "y": 230}]
      }, {
        "name": "Vue",
        "data": [{"x": 14, "y": 220}, {"x": 15, "y": 280}, {"x": 16, "y": 230}, {"x": 18, "y": 320}, {
          "x": 17.5,
          "y": 280
        }, {"x": 19, "y": 250}, {"x": 20, "y": 350}, {"x": 20.5, "y": 320}, {"x": 20, "y": 320}, {
          "x": 19,
          "y": 280
        }, {"x": 17, "y": 280}, {"x": 22, "y": 300}, {"x": 18, "y": 120}]
      }, {
        "name": "React",
        "data": [{"x": 14, "y": 290}, {"x": 13, "y": 190}, {"x": 20, "y": 220}, {"x": 21, "y": 350}, {
          "x": 21.5,
          "y": 290
        }, {"x": 22, "y": 220}, {"x": 23, "y": 140}, {"x": 19, "y": 400}, {"x": 20, "y": 200}, {
          "x": 22,
          "y": 90
        }, {"x": 20, "y": 120}]
      }],
      filter: ref('Daily')
    }
  },
  computed: {
    scatterChartConfig() {
      return {
        "chart": {
          "parentHeightOffset": 0,
          "toolbar": {"show": false},
          "zoom": {"type": "xy", "enabled": true}
        },
        "legend": {
          "position": "top",
          "horizontalAlign": "left",
          "markers": {"offsetX": -3},
          "fontSize": "13px",
          "labels": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.68)"},
          "itemMargin": {"vertical": 3, "horizontal": 10}
        },
        "colors": ["#ff9f43", "#7367f0", "#28c76f"],
        "grid": {"borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)", "xaxis": {"lines": {"show": true}}},
        "yaxis": {"labels": {"style": {"fontSize": "0.8125rem", "colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)"}}},
        "xaxis": {
          "tickAmount": 10,
          "axisBorder": {"show": false},
          "axisTicks": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"},
          "crosshairs": {"stroke": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"}},
          "labels": {"style": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)", "fontSize": "0.8125rem"}}
        }
      }
    }
  }
})
</script>
