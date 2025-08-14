<template>
  <q-card bordered class="card_style no-shadow fit box q-pa-none q-ma-none">
    <q-card-section class="row q-pb-none">
      <span class="text-weight-medium title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ data.stats }}</span>
      <div class="text-weight-medium col-12 sub_title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
        {{ data.title }}
      </div>
    </q-card-section>
    <q-card-section class="q-pa-none q-my-sm q-px-lg">
      <VueApexCharts
        :series="data.series"
        :options="data.chartOptions"
        :height="data.height"
      />
    </q-card-section>
    <q-card-section class="q-pt-sm">
      <span class="text-weight-medium title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">624k</span>
      <span class="float-right text-green-5">+8.24%</span>
    </q-card-section>
  </q-card>
</template>

<script>

export default {
  name: "EcommerceProfit",
  setup() {
    return {
      data: {
        title: 'Income',
        color: '#28C76F',
        icon: 'tabler:credit-card',
        stats: 'Previous Month',
        height: 130,
        series: [{"data": [0, 25, 10, 40, 25, 55]}],
        chartOptions: {"chart": {"height": 90, "type": "line", "parentHeightOffset": 0, "toolbar": {"show": false}},
          "grid": {
            "borderColor": "rgba(47,43,61,0.16)",
            "strokeDashArray": 6,
            "xaxis": {"lines": {"show": true}},
            "yaxis": {"lines": {"show": false}},
            "padding": {"top": -18, "left": -4, "right": 7, "bottom": -10}
          },
          "colors": ["#00CFE8"],
          "stroke": {"width": 2},
          "tooltip": {"enabled": false, "shared": false, "intersect": true, "x": {"show": false}},
          "xaxis": {
            "labels": {"show": false},
            "axisTicks": {"show": false},
            "axisBorder": {"show": false},
            "convertedCatToNumeric": true
          },
          "yaxis": {"labels": {"show": false}},
          "markers": {
            "size": 3.5,
            "fillColor": "#00CFE8",
            "strokeColors": "transparent",
            "strokeWidth": 3.2,
            "discrete": [{
              "seriesIndex": 0,
              "dataPointIndex": 5,
              "fillColor": "#FFFFFF",
              "strokeColor": "#00CFE8",
              "size": 5,
              "shape": "circle"
            }],
            "hover": {"size": 5.5}
          },
          "responsive": [{"breakpoint": 960, "options": {"chart": {"height": 110}}}]
        },
      }
    }
  }
}
</script>

<style scoped>
.title {
  font-size: 1.125rem;
  line-height: 1.5rem;
}

.sub_title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
