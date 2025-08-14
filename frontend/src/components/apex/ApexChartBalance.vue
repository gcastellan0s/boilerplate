<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-lg-8">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">Balance</div>
        <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Commercial networks &amp;
          enterprises
        </div>
      </div>
      <div class="col-lg-4">
        <div class="float-right">
          <span class="text-subtitle2" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">$221,267 <q-chip
            icon="straight" color="grey-2" text-color="orange-8">22%</q-chip></span>
        </div>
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
import {defineComponent} from 'vue'

export default defineComponent({
  name: "ApexChartBalance",
  setup() {
    return {
      series: [{"data": [280, 200, 220, 180, 270, 250, 70, 90, 200, 150, 160, 100, 150, 100, 50]}],
    }
  },
  computed: {
    chartConfig() {
      return {
        "chart": {"parentHeightOffset": 0, "zoom": {"enabled": false}, "toolbar": {"show": false}},
        "colors": ["#ff9f43"],
        "stroke": {"curve": "straight"},
        "dataLabels": {"enabled": false},
        "markers": {"strokeWidth": 7, "strokeOpacity": 1, "colors": ["#ff9f43"], "strokeColors": ["#fff"]},
        "grid": {"padding": {"top": -10}, "borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)", "xaxis": {"lines": {"show": true}}},
        "tooltip": {},
        "yaxis": {"labels": {"style": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)", "fontSize": "0.8125rem"}}},
        "xaxis": {
          "axisBorder": {"show": false},
          "axisTicks": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"},
          "crosshairs": {"stroke": {"color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"}},
          "labels": {"style": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)", "fontSize": "0.8125rem"}},
          "categories": ["7/12", "8/12", "9/12", "10/12", "11/12", "12/12", "13/12", "14/12", "15/12", "16/12", "17/12", "18/12", "19/12", "20/12", "21/12"]
        }
      }
    }
  }
})
</script>
