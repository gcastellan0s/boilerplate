<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="q-px-lg q-pt-lg q-pb-none row">
      <div class="heading col-12" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Average Daily Sales
      </div>
      <span class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Total Sales This Month
      </span>
      <div class="heading col-12" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
        $28,450
      </div>
    </q-card-section>
    <q-card-section class="q-pa-none q-pt-md">
      <VueApexCharts
        :series="data.series"
        :options="data.chartOptions"
        :height="122"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {useQuasar} from "quasar";

export default {
  name: "AverageDailySales",
  data() {
    const $q = useQuasar()
    return {
      $q,
      data: {
        series: [{"data": [400, 200, 650, 500]}],
        chartOptions: {
          "chart": {"type": "area", "toolbar": {"show": false}, "sparkline": {"enabled": true}},
          "markers": {"colors": "transparent", "strokeColors": "transparent"},
          "grid": {"show": false},
          "colors": ["#28C76F"],
          "fill": {"type": "gradient", "gradient": {"shadeIntensity": 0.8, "opacityFrom": 0.6, "opacityTo": 0.1}},
          "dataLabels": {"enabled": false},
          "stroke": {"width": 2, "curve": "smooth"},
          "xaxis": {
            "show": true,
            "lines": {"show": false},
            "labels": {"show": false},
            "stroke": {"width": 0},
            "axisBorder": {"show": false},
            "convertedCatToNumeric": true
          },
          "yaxis": {"stroke": {"width": 0}, "show": false},
          "responsive": [{"breakpoint": 1387, "options": {"chart": {"height": 80}}}, {
            "breakpoint": 1200,
            "options": {"chart": {"height": 120}}
          }]
        }
        ,
      }
    }
  }
}
</script>

<style scoped>
.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}

.heading {
  font-weight: 500 !important;
  font-size: 1.125rem;
  line-height: 1.37;
}


.custom_margin_top {
  margin-top: -40px;
}

.revenue_item {
  position: absolute;
  bottom: 22px;
  left: 22px;
}
</style>
