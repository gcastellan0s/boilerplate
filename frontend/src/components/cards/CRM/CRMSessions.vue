<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="q-px-lg q-pt-lg q-pb-none row">
      <div class="heading col-12" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Interactions
      </div>
      <span class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Previous Month</span>
    </q-card-section>

    <q-card-section class="q-pa-none">
      <VueApexCharts
        :series="data.series"
        :options="data.chartOptions"
        :height="data.height"
      />
      <div class="q-pb-md text-center" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
        <span class="text-h6 q-mr-lg">75k</span>
        <span class="text-negative">
              -6.2%
            </span>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  name: "CRMSessions",
  data() {
    return {
      data: {
        title: 'Revenue Generated',
        color: '#28C76F',
        icon: 'tabler:credit-card',
        stats: '97.5k',
        height: 100,
        series: [{"name": "PRODUCT A", "data": [4, 3, 6, 4, 3]}, {"name": "PRODUCT B", "data": [-3, -4, -3, -2, -3]}],
        chartOptions: {
          "chart": {"type": "bar", "parentHeightOffset": 0, "stacked": true, "toolbar": {"show": false}},
          "series": [{"name": "PRODUCT A", "data": [4, 3, 6, 4, 3]}, {
            "name": "PRODUCT B",
            "data": [-3, -4, -3, -2, -3]
          }],
          "plotOptions": {
            "bar": {
              "horizontal": false,
              "columnWidth": "40%",
              "barHeight": "100%",
              "borderRadius": 5,
              "startingShape": "rounded",
              "endingShape": "rounded"
            }
          },
          "dataLabels": {"enabled": false},
          "tooltip": {"enabled": false},
          "stroke": {"curve": "smooth", "width": 1, "lineCap": "round", "colors": ["#FFFFFF"]},
          "legend": {"show": false},
          "colors": ["rgba(115,103,240,1)", "rgba(40,199,111,1)"],
          "grid": {"show": false, "padding": {"top": -41, "right": 0, "left": 20, "bottom": -15}},
          "xaxis": {
            "categories": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            "labels": {"show": false},
            "axisBorder": {"show": false},
            "axisTicks": {"show": false},
            "convertedCatToNumeric": false
          },
          "yaxis": {"show": false},
          "responsive": [{
            "breakpoint": 1441,
            "options": {"plotOptions": {"bar": {"columnWidth": "50%"}}}
          }, {"breakpoint": 1300, "options": {"plotOptions": {"bar": {"columnWidth": "50%"}}}}, {
            "breakpoint": 1279,
            "options": {"plotOptions": {"bar": {"borderRadius": 6, "columnWidth": "20%"}}}
          }, {
            "breakpoint": 1025,
            "options": {"plotOptions": {"bar": {"borderRadius": 7, "columnWidth": "25%"}}, "chart": {"height": 110}}
          }, {"breakpoint": 960, "options": {"plotOptions": {"bar": {"borderRadius": 6}}}}, {
            "breakpoint": 782,
            "options": {"plotOptions": {"bar": {"columnWidth": "30%"}}}
          }, {
            "breakpoint": 600,
            "options": {"plotOptions": {"bar": {"borderRadius": 12, "columnWidth": "20%"}}, "chart": {"height": 160}}
          }, {"breakpoint": 426, "options": {"plotOptions": {"bar": {"borderRadius": 8}}}}, {
            "breakpoint": 376,
            "options": {"plotOptions": {"bar": {"borderRadius": 6}}}
          }],
          "states": {"hover": {"filter": {"type": "none"}}, "active": {"filter": {"type": "none"}}}
        },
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
