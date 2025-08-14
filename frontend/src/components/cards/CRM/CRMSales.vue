<template>
  <q-card class="no-shadow card-style fit" bordered>
    <q-card-section class="q-px-lg q-pt-lg q-pb-none row">
      <div class="heading col-12" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Revenue
      </div>
      <span class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Past Year</span>
    </q-card-section>
    <q-card-section class="q-pa-none">
      <VueApexCharts
        :series="data.series"
        :options="data.chartOptions"
        :height="data.height"
      />
      <div class="q-pb-md text-center" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
        <span class="text-h6 q-mr-lg">43k</span>
        <span class="text-negative">
          -16.2%
        </span>
      </div>
    </q-card-section>
  </q-card>
</template>
<script>
import {useQuasar} from "quasar";

export default {
  name: "CRMSales",
  data() {
    const $q = useQuasar()
    return {
      data: {
        title: 'Revenue Generated',
        color: $q.dark.isActive ?'#aeb0cc':'#28C76F',
        icon: 'tabler:credit-card',
        stats: '97.5k',
        height: 97,
        series: [{
          data: [
            300,
            350,
            330,
            380,
            340,
            400,
            380,
          ],
        }],
        chartOptions: {
          chart: {
            height: 110,
            type: 'area',
            parentHeightOffset: 0,
            toolbar: {show: false},
            sparkline: {enabled: true},
          },
          tooltip: {enabled: false},
          markers: {
            colors: 'transparent',
            strokeColors: 'transparent',
          },
          grid: {show: false},
          colors: ['#28C76F'],
          fill: {
            type: 'gradient',
            gradient: {
              shadeIntensity: 0.8,
              opacityFrom: 0.6,
              opacityTo: 0.1,
            },
          },
          dataLabels: {enabled: false},
          stroke: {
            width: 2,
            curve: 'smooth',
          },
          xaxis: {
            show: true,
            lines: {show: false},
            labels: {show: false},
            stroke: {width: 0},
            axisBorder: {show: false},
          },
          yaxis: {
            stroke: {width: 0},
            show: false,
          },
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
