<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-lg-12">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">Expense Ratio</div>
        <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Spending on various
          categories
        </div>

      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <VueApexCharts
        type="donut"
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
  name: "ApexChartExpenseRatio",
  setup() {
    return {
      series: [85, 16, 50, 50]
    }
  },
  computed: {
    chartConfig() {
      return {
        "stroke": {"width": 0},
        "labels": ["Operational", "Networking", "Hiring", "R&D"],
        "colors": ["#fdd835", "#ffa1a1", "#826bf8", "#00d4bd"],
        "dataLabels": {"enabled": true},
        "legend": {
          "position": "bottom",
          "markers": {"offsetX": -3},
          "fontSize": "13px",
          "labels": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.68)"},
          "itemMargin": {"vertical": 3, "horizontal": 10}
        },
        "plotOptions": {
          "pie": {
            "donut": {
              "labels": {
                "show": true,
                "name": {"fontSize": "1.125rem"},
                "value": {"fontSize": "1.125rem", "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.68)"},
                "total": {"show": true, "fontSize": "1.125rem", "label": "Operational", "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.78)"}
              }
            }
          }
        },
        "responsive": [{
          "breakpoint": 992,
          "options": {"chart": {"height": 380}, "legend": {"position": "bottom"}}
        }, {
          "breakpoint": 576,
          "options": {
            "chart": {"height": 320},
            "plotOptions": {
              "pie": {
                "donut": {
                  "labels": {
                    "show": true,
                    "name": {"fontSize": "0.9375rem"},
                    "value": {"fontSize": "0.9375rem"},
                    "total": {"fontSize": "0.9375rem"}
                  }
                }
              }
            }
          }
        }]
      }
    }
  }
})
</script>
