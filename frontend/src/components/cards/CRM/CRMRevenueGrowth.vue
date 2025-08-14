<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="q-pa-lg row">
      <div class="heading col-12" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Earnings Increase
      </div>
      <span class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Weekly Overview</span>
    </q-card-section>
    <q-card-section class="q-px-lg">
      <div class="row q-col-gutter-lg">
        <div class="col-5 q-pa-md">
          <div class="text-h5 revenue_item text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            $47,873<br>
            <q-chip dense square color="green-1" text-color="green">
              +5.2%
            </q-chip>
          </div>
        </div>
        <div class="col-7 q-pt-none custom_margin_top">
          <VueApexCharts
            :options="chartOptions"
            :series="series"
            height="150"
          />
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  name: "CRMRevenueGrowth",
  data() {
    return {
      chartOptions: {
        "chart": {"parentHeightOffset": 0, "type": "bar", "toolbar": {"show": false}},
        "plotOptions": {
          "bar": {
            "barHeight": "50%",
            "columnWidth": "50%",
            "startingShape": "rounded",
            "endingShape": "rounded",
            "borderRadius": 6,
            "distributed": true
          }
        },
        "grid": {"show": false, "padding": {"top": -30, "bottom": 0, "left": -10, "right": 0}},
        "colors": ["#e2f7e8", "#e2f7e8", "#e2f7e8", "#e2f7e8", "#56d085", "#e2f7e8", "#e2f7e8"],
        "dataLabels": {"enabled": false},
        "legend": {"show": false},
        "xaxis": {
          "categories": ["M", "T", "W", "T", "F", "S", "S"],
          "axisBorder": {"show": false},
          "axisTicks": {"show": false},
          "labels": {"style": {"colors": "rgba(47,43,61,0.42)", "fontSize": "13px", "fontFamily": "Public Sans"}},
          "convertedCatToNumeric": false
        },
        "yaxis": {"labels": {"show": false}},
        "tooltip": {"enabled": false},
        "responsive": [{"breakpoint": 1025, "options": {"chart": {"height": 150}}}]
      },
      series: [{"data": [20, 15, 30, 15, 70, 35, 40]}],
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
