<template>
  <q-card bordered class="card_style fit no-shadow box q-pa-none q-ma-none">
    <q-card-section class="row q-pb-none">
      <div class="row" style="width: 100%">
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <span class="text-weight-medium title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{
              data.stats
            }}</span>
          <div class="col-12 sub_title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
            {{ data.title }}
          </div>
          <div class="text-weight-medium text-h5 q-mt-xl" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            6,312
          </div>
          <div class="q-mt-sm text-green-5">+ 35.8%</div>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12 q-pt-lg">
          <VueApexCharts
            :series="data.series"
            :options="chartOptions"
            :height="data.height"
          />
        </div>
      </div>

    </q-card-section>

  </q-card>
</template>

<script>

export default {
  name: "EcommerceLead",
  setup() {
    return {
      data: {
        title: 'Weekly Report',
        color: '#28C76F',
        icon: 'tabler:credit-card',
        stats: 'Sales Leads',
        height: 120,
        series: [45, 58, 30, 50],
      }
    }
  },
  computed: {
    chartOptions() {
      return {
        "chart": {"parentHeightOffset": 0, "type": "donut"},
        "labels": ["Electronic", "Sports", "Decor", "Fashion"],
        "colors": ["#28C76F", "#28c76fb3", "#28c76f80", "rgba(40,199,111,0.2)"],
        "stroke": {"width": 0},
        "dataLabels": {"enabled": false},
        "legend": {"show": false},
        "tooltip": {"theme": false},
        "grid": {"padding": {"top": 0, "bottom": -10, "right": -20, "left": -20}},
        "states": {"hover": {"filter": {"type": "none"}}},
        "plotOptions": {
          "pie": {
            "donut": {
              "size": "70%",
              "labels": {
                "show": true,
                "value": {
                  "fontSize": "1.375rem",
                  "fontFamily": "Public Sans",
                  "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.78)",
                  "fontWeight": 600,
                  "offsetY": -15
                },
                "name": {"offsetY": 20, "fontFamily": "Public Sans"},
                "total": {
                  "show": true,
                  "showAlways": true,
                  "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"#28C76F",
                  "fontSize": ".8125rem",
                  "label": "Total",
                  "fontFamily": "Public Sans"
                }
              }
            }
          }
        },
        "responsive": [{"breakpoint": 1280, "options": {"chart": {"width": 200, "height": 160}}}, {
          "breakpoint": 420,
          "options": {"chart": {"width": 150, "height": 120}}
        }]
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
