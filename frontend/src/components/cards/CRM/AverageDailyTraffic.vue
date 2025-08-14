<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="q-px-lg q-pt-lg q-pb-none row">
      <div class="heading col-12" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">2.84k
      </div>
      <span class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Avg Daily Traffic
      </span>
      <div class="heading col-12" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
        $28,450
      </div>
    </q-card-section>
    <q-card-section class=" ">
      <VueApexCharts
        :series="series"
        :options="chartOptions"
        :height="122"
      />
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  name: "AverageDailyTraffic",
  data() {
    return {
        series: [{"data": [30, 40, 50, 60, 70, 80, 90]}],
        chartOptions: {
          "chart": {"parentHeightOffset": 0, "type": "bar", "toolbar": {"show": false}},
          "plotOptions": {
            "bar": {
              "barHeight": "100%",
              "columnWidth": "10px",
              "startingShape": "rounded",
              "endingShape": "rounded",
              "borderRadius": 6
            }
          },
          "colors": ["rgba(255,159,67, 1)"],
          "grid": {"show": false, "padding": {"top": -30, "left": -18, "bottom": -13, "right": -10}},
          "dataLabels": {"enabled": false},
          "tooltip": {"enabled": false},
          "legend": {"show": false},
          "xaxis": {
            "categories": ["01", "02", "03", "04", "05", "06", "07"],
            "axisBorder": {"show": false},
            "axisTicks": {"show": false},
            "labels": {
              "style": {"colors": "rgba(47,43,61,0.42)", "fontSize": "13px", "fontFamily": "Public sans"},
              "show": true
            },
            "convertedCatToNumeric": false
          },
          "yaxis": {"labels": {"show": false}},
          "responsive": [{
            "breakpoint": 1441,
            "options": {"plotOptions": {"bar": {"borderRadius": 5}}}
          }, {
            "breakpoint": 1200,
            "options": {"plotOptions": {"bar": {"columnWidth": "25%", "borderRadius": 5}}}
          }, {
            "breakpoint": 992,
            "options": {"plotOptions": {"bar": {"borderRadius": 5, "columnWidth": "25%"}}}
          }, {"breakpoint": 836, "options": {"plotOptions": {"bar": {"columnWidth": "30%"}}}}, {
            "breakpoint": 738,
            "options": {"plotOptions": {"bar": {"columnWidth": "35%", "borderRadius": 5}}}
          }, {
            "breakpoint": 576,
            "options": {"plotOptions": {"bar": {"columnWidth": "25%", "borderRadius": 5}}}
          }, {
            "breakpoint": 500,
            "options": {"plotOptions": {"bar": {"columnWidth": "24%", "borderRadius": 5}}}
          }, {"breakpoint": 450, "options": {"plotOptions": {"bar": {"borderRadius": 5}}}}]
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
