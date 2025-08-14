<template>
  <q-card style="height: 100%" class="row no-shadow bg-white no-shadow card_style" bordered>
    <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
      <q-card flat class=" q-pa-none q-ma-none">
        <q-card-section class="row">
          <div class="text-h6 col-12" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">Gross Revenue
          </div>
        </q-card-section>
        <q-card-section class="q-pt-none">
          <VueApexCharts
            :series="data.series"
            :options="data.chartOptions"
            :height="data.height"
          />
        </q-card-section>
      </q-card>
    </div>
    <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12 q-pt-xl" style="border-left: 1px solid lightgrey">
      <q-card flat class=" q-pa-none q-ma-none">
        <q-card-section class="row">
          <div class="text-grey-7 text-h6 col-12 text-primary text-center">
            <q-select style="width: 100px;margin: auto;" color="primary" label-color="primary" outlined dense
                      v-model="select_year" :options="['2023','2022']"/>
          </div>
        </q-card-section>
        <q-card-section class="q-pt-none q-mt-md text-grey-7 text-center">
          <span class="text-weight-medium text-h5" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-9'">{{
              data.stats
            }}</span>
          <div class="text-subtitle2 col-12" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            {{ data.title }}
          </div>
        </q-card-section>
        <q-card-section class="q-pa-none q-px-md">
          <VueApexCharts
            :series="data.line_series"
            :options="data.chartLineOptions"
            height="120"
          />
        </q-card-section>

        <q-card-section class="text-center text-body1 text-grey-7 q-pt-none q-mt-md">
          <q-btn color="primary" class="" no-caps padding="sm lg">Raise Budget</q-btn>
        </q-card-section>
      </q-card>
    </div>
  </q-card>
</template>

<script>
export default {
  name: "EcommerceRevenue",
  setup() {
    return {
      select_year: '2023',
    }
  },
  computed: {

    data() {
      return {
        title: 'Budget: 16,800',
        color: '#28C76F',
        icon: 'tabler:credit-card',
        stats: '$15,825',
        height: 370,
        series: [{"name": "Earning", "data": [270, 210, 180, 200, 250, 280, 250, 270, 150]}, {
          "name": "Expense",
          "data": [-140, -160, -180, -150, -100, -60, -80, -100, -180]
        }],
        chartOptions: {
          "chart": {"parentHeightOffset": 0, "stacked": true, "type": "bar", "toolbar": {"show": false}},
          "tooltip": {"enabled": false},
          "plotOptions": {
            "bar": {
              "horizontal": false,
              "columnWidth": "45%",
              "borderRadius": 8,
              "startingShape": "rounded",
              "endingShape": "rounded"
            }
          },
          "colors": ["rgba(115,103,240, 1)", "rgba(255,159,67, 1)"],
          "dataLabels": {"enabled": false},
          "stroke": {
            "curve": "smooth",
            "width": 6,
            "lineCap": "round",
            "colors": [this.$q.dark.isActive ? "#2b2c3f" : "#FFFFFF"]
          },
          "legend": {
            "show": true,
            "horizontalAlign": "left",
            "position": "top",
            "fontFamily": "Public Sans",
            "markers": {"height": 12, "width": 12, "radius": 12, "offsetX": -3, "offsetY": 2},
            "labels": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.78)"},
            "itemMargin": {"horizontal": 5}
          },
          "grid": {"show": false, "padding": {"bottom": -8, "top": 20}},
          "xaxis": {
            "categories": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
            "labels": {
              "style": {
                "fontSize": "13px",
                "colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)",
                "fontFamily": "Public Sans"
              }
            },
            "axisTicks": {"show": false},
            "axisBorder": {"show": false},
            "convertedCatToNumeric": false
          },
          "yaxis": {
            "labels": {
              "offsetX": -16,
              "style": {
                "fontSize": "13px",
                "colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)",
                "fontFamily": "Public Sans"
              }
            }, "min": -200, "max": 300, "tickAmount": 5
          },
          "responsive": [{
            "breakpoint": 1700,
            "options": {"plotOptions": {"bar": {"columnWidth": "43%"}}}
          }, {"breakpoint": 1441, "options": {"plotOptions": {"bar": {"columnWidth": "52%"}}}}, {
            "breakpoint": 1280,
            "options": {"plotOptions": {"bar": {"columnWidth": "38%"}}}
          }, {
            "breakpoint": 1025,
            "options": {"plotOptions": {"bar": {"columnWidth": "70%"}}, "chart": {"height": 390}}
          }, {"breakpoint": 991, "options": {"plotOptions": {"bar": {"columnWidth": "38%"}}}}, {
            "breakpoint": 850,
            "options": {"plotOptions": {"bar": {"columnWidth": "48%"}}}
          }, {
            "breakpoint": 449,
            "options": {
              "plotOptions": {"bar": {"columnWidth": "70%"}},
              "chart": {"height": 360},
              "xaxis": {"labels": {"offsetY": -5}}
            }
          }, {"breakpoint": 394, "options": {"plotOptions": {"bar": {"columnWidth": "88%"}}}}],
          "states": {"hover": {"filter": {"type": "none"}}, "active": {"filter": {"type": "none"}}}
        },
        chartLineOptions: {
          "chart": {"toolbar": {"show": false}, "zoom": {"enabled": false}, "type": "line"},
          "stroke": {"curve": "smooth", "dashArray": [5, 0], "width": [1, 2]},
          "legend": {"show": false},
          "colors": ["rgba(47,43,61,0.16)", "#7367F0"],
          "grid": {
            "show": false,
            "borderColor": "rgba(47,43,61,0.16)",
            "padding": {"top": -30, "bottom": -15, "left": 25}
          },
          "markers": {"size": 0},
          "xaxis": {
            "labels": {"show": false},
            "axisTicks": {"show": false},
            "axisBorder": {"show": false},
            "convertedCatToNumeric": true
          },
          "yaxis": {"show": false},
          "tooltip": {"enabled": false}
        },
        line_series: [{"name": "Last Month", "data": [20, 10, 30, 16, 24, 5, 40, 23, 28, 5, 30]}, {
          "name": "This Month",
          "data": [50, 40, 60, 46, 54, 35, 70, 53, 58, 35, 60]
        }]
      }
    }
  }
}
</script>

<style scoped>
.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}

.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}

.list_title {
  font-size: 1.125rem !important;
  font-weight: 500;
  line-height: 1.5rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}
</style>
