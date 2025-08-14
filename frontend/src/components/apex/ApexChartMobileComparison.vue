<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-lg-12">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">Mobile Comparison</div>
        <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'"></div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <VueApexCharts
        type="radar"
        height="410"
        :options="chartConfig"
        :series="series"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {defineComponent} from 'vue'

export default defineComponent({
  name: "ApexChartMobileComparison",
  setup() {
    return {
      series: [{"name": "iPhone 12", "data": [41, 64, 81, 60, 42, 42, 33, 23]}, {
        "name": "Samsung s20",
        "data": [65, 46, 42, 25, 58, 63, 76, 43]
      }]
    }
  },
  computed: {
    chartConfig() {
      return {
        "chart": {
          "parentHeightOffset": 0,
          "toolbar": {"show": false},
          "dropShadow": {"top": 1, "blur": 8, "left": 1, "opacity": 0.2, "enabled": false}
        },
        "markers": {"size": 0},
        "fill": {"opacity": [1, 0.8]},
        "colors": ["#9b88fa", "#ffa1a1"],
        "stroke": {"width": 0, "show": false},
        "legend": {
          "fontSize": "13px",
          "labels": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.68)"},
          "markers": {"offsetX": -3},
          "itemMargin": {"vertical": 3, "horizontal": 10}
        },
        "plotOptions": {
          "radar": {
            "polygons": {
              "strokeColors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)",
              "connectorColors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"
            }
          }
        },
        "grid": {"show": false, "padding": {"top": -20, "bottom": -20}},
        "yaxis": {"show": false},
        "xaxis": {
          "categories": ["Battery", "Brand", "Camera", "Memory", "Storage", "Display", "OS", "Price"],
          "labels": {
            "style": {
              "fontSize": "0.8125rem",
              "colors": ["rgba(47,43,61,0.42)", "rgba(47,43,61,0.42)", "rgba(47,43,61,0.42)", "rgba(47,43,61,0.42)", "rgba(47,43,61,0.42)", "rgba(47,43,61,0.42)", "rgba(47,43,61,0.42)", "rgba(47,43,61,0.42)"]
            }
          }
        }
      }
    }
  }
})
</script>
