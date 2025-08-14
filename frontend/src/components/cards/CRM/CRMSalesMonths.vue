<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="q-px-lg q-pt-lg row q-pb-none">
      <div class="heading col-12" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Monthly Sales
      </div>
      <span class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Past 6 Months</span>
    </q-card-section>

    <q-card-section class="q-px-lg q-pt-none">
      <div class="row">
        <VueApexCharts
          :options="chartOptions"
          :series="series"
          height="355"
        />
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  name: "CRMSalesMonths",
  data() {
    return {
      series: [{"name": "Sales", "data": [32, 27, 27, 30, 25, 25]}, {
        "name": "Visits",
        "data": [25, 35, 20, 20, 20, 20]
      }],
    }
  },
  computed: {
    chartOptions() {
      return {
        "chart": {"type": "radar", "toolbar": {"show": false}},
        "plotOptions": {
          "radar": {
            "polygons": {
              "strokeColors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)",
              "connectorColors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"
            }
          }
        },
        "stroke": {"show": false, "width": 0},
        "legend": {
          "show": true,
          "fontSize": "13px",
          "position": "bottom",
          "labels": {
            "colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.78)",
            "useSeriesColors": false
          },
          "markers": {"height": 10, "width": 10, "offsetX": -3},
          "itemMargin": {"horizontal": 10},
          "onItemHover": {"highlightDataSeries": false}
        },
        "colors": ["#7367F0", "#00CFE8"],
        "fill": {"opacity": [1, 0.85]},
        "markers": {"size": 0},
        "grid": {"show": false, "padding": {"top": 0, "bottom": -5}},
        "xaxis": {
          "categories": ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
          "labels": {
            "show": true,
            "style": {
              "colors": [this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)", this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)", this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)", this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)", this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)", this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)"],
              "fontSize": "13px",
              "fontFamily": "Public Sans"
            }
          },
          "convertedCatToNumeric": false
        },
        "yaxis": {"show": false, "min": 0, "max": 40, "tickAmount": 4},
        "responsive": [{"breakpoint": 769, "options": {"chart": {"height": 372}}}]
      }
    },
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
