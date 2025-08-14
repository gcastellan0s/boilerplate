<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-md">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <ApexChartAreaChart/>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <ApexChartDataScience/>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <ApexChartNewTechnologiesData/>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <ApexChartBalance/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <ApexChartHorizontalBar/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <ApexChartStocksPrices/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <ApexChartDailySalesStates/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <ApexChartStatistics/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <ApexChartMobileComparison/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <ApexChartExpenseRatio/>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import ApexChartAreaChart from "components/apex/ApexChartAreaChart.vue";
import ApexChartDataScience from "components/apex/ApexChartDataScience.vue";
import ApexChartNewTechnologiesData from "components/apex/ApexChartNewTechnologiesData.vue";
import ApexChartBalance from "components/apex/ApexChartBalance.vue";
import ApexChartHorizontalBar from "components/apex/ApexChartHorizontalBar.vue";
import ApexChartStocksPrices from "components/apex/ApexChartStocksPrices.vue";
import ApexChartDailySalesStates from "components/apex/ApexChartDailySalesStates.vue";
import ApexChartStatistics from "components/apex/ApexChartStatistics.vue";
import ApexChartMobileComparison from "components/apex/ApexChartMobileComparison.vue";
import ApexChartExpenseRatio from "components/apex/ApexChartExpenseRatio.vue";

export default defineComponent({
  name: 'ApexChart',
  components: {
    ApexChartExpenseRatio,
    ApexChartMobileComparison,
    ApexChartStatistics,
    ApexChartDailySalesStates,
    ApexChartStocksPrices,
    ApexChartHorizontalBar,
    ApexChartBalance, ApexChartNewTechnologiesData, ApexChartDataScience, ApexChartAreaChart
  }
})
</script>
