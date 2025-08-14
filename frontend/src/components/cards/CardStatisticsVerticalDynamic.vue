<template>
  <q-card style="height: 100%" flat class="no-shadow card_style fit" bordered>
    <q-card-section class="row q-pb-none">
      <div class="col-12">
        <q-avatar round :style="{'background-color':data.color}" :text-color="data.text_color"
                  size="42px"
                  class="q-mb-md">
          <Icon :icon="data.icon"/>
        </q-avatar>
      </div>
      <span class="text-weight-medium title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{
          data.stats
        }}</span>
      <div class="text-weight-medium col-12 sub_title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
        {{ data.title }}
      </div>
    </q-card-section>
    <q-card-section class="q-pa-none">
      <VueApexCharts
        :series="data.series"
        :options="data.chartOptions"
        :height="data.height"
      />
    </q-card-section>
  </q-card>
</template>

<script>

export default {
  name: "CardStatisticsVerticalDynamic",
  props: {
    data: {
      type: Object,
      default: {
        title: 'Revenue Generated',
        color: '#28C76F',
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
        }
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
