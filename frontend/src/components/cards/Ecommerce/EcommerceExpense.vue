<template>
  <q-card bordered class="card_style no-shadow box q-pa-none fit q-ma-none">
    <q-card-section class="row q-pb-none">
      <span class=" text-weight-medium title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{
          data.stats
        }}</span>
      <div class=" text-weight-medium col-12 sub_title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
        {{ data.title }}
      </div>
    </q-card-section>
    <q-card-section class="q-pa-none q-my-sm">
      <VueApexCharts
        :series="data.series"
        :options="chartOptions"
        :height="data.height"
      />
    </q-card-section>
    <q-card-section>
      <div class="text-center q-px-md text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">$22k
        Expenses more than last month
      </div>
    </q-card-section>
  </q-card>
</template>

<script>

export default {
  name: "EcommerceExpense",
  setup() {
    return {
      data: {
        title: 'Expenses',
        color: '#28C76F',
        icon: 'tabler:credit-card',
        stats: '22.5k',
        height: 120,
        series: [78],
      }
    }
  },
  computed: {
    chartOptions() {
      return {
        "chart": {"sparkline": {"enabled": true}, "parentHeightOffset": 0, "type": "radialBar"},
        "colors": ["#FF9F43"],
        "plotOptions": {
          "radialBar": {
            "offsetY": 0,
            "startAngle": -90,
            "endAngle": 90,
            "hollow": {"size": "65%"},
            "track": {"strokeWidth": "45%", "background": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.16)"},
            "dataLabels": {
              "name": {"show": false},
              "value": {"fontSize": "22px", "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.78)", "fontWeight": 600, "offsetY": -5}
            }
          }
        },
        "grid": {"show": false, "padding": {"bottom": 5}},
        "stroke": {"lineCap": "round"},
        "labels": ["Progress"],
        "responsive": [{
          "breakpoint": 1442,
          "options": {
            "chart": {"height": 140},
            "plotOptions": {"radialBar": {"dataLabels": {"value": {"fontSize": "18px"}}, "hollow": {"size": "60%"}}}
          }
        }, {"breakpoint": 1370, "options": {"chart": {"height": 120}}}, {
          "breakpoint": 1280,
          "options": {
            "chart": {"height": 150},
            "plotOptions": {"radialBar": {"dataLabels": {"value": {"fontSize": "18px"}}, "hollow": {"size": "70%"}}}
          }
        }, {
          "breakpoint": 960,
          "options": {
            "chart": {"height": 250},
            "plotOptions": {"radialBar": {"hollow": {"size": "70%"}, "dataLabels": {"value": {"fontSize": "18px"}}}}
          }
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
