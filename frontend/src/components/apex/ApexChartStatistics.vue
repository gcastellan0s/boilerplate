<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-lg-12">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">Statistics</div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <VueApexCharts
        type="radialBar"
        height="400"
        :options="chartConfig"
        :series="series"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {defineComponent} from 'vue'

export default defineComponent({
  name: "ApexChartStatistics",
  setup() {
    return {
      series: [80, 50, 35],
    }
  },
  computed: {
    chartConfig() {
      return {
        "stroke": {"lineCap": "round"},
        "labels": ["Comments", "Replies", "Shares"],
        "legend": {
          "show": true,
          "fontSize": "13px",
          "position": "bottom",
          "labels": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.68)"},
          "markers": {"offsetX": -3},
          "itemMargin": {"vertical": 3, "horizontal": 10}
        },
        "colors": ["#fdd835", "#32baff", "#7367f0"],
        "plotOptions": {
          "radialBar": {
            "hollow": {"size": "30%"},
            "track": {"margin": 15, "background": "#F5F5F5"},
            "dataLabels": {
              "name": {"fontSize": "2rem"},
              "value": {"fontSize": "0.9375rem", "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.68)"},
              "total": {
                "show": true,
                "fontWeight": 400,
                "label": "Comments",
                "fontSize": "1.125rem",
                "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.78)"
              }
            }
          }
        },
        "grid": {"padding": {"top": -30, "bottom": -25}}
      }
    }
  }
})
</script>
