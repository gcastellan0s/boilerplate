<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-md">
      <div class="col-12">
        <ChartJsLineChart/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <ChartJsRadarChart/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <ChartJsPolarAreaChart/>
      </div>


      <div class="col-12">
        <ChartJsScatterChart/>
      </div>

      <div class="col-12">
        <ChartJsLineAreaChart/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <ChartJsBarChart/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <ChartJsHorizontalBarChart/>
      </div>


    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import ChartJsLineChart from "components/chartjs/ChartJsLineChart.vue";
import ChartJsRadarChart from "components/chartjs/ChartJsRadarChart.vue";
import ChartJsPolarAreaChart from "components/chartjs/ChartJsPolarAreaChart.vue";
import ChartJsBubbleChart from "components/chartjs/ChartJsBubbleChart.vue";
import ChartJsScatterChart from "components/chartjs/ChartJsScatterChart.vue";
import ChartJsLineAreaChart from "components/chartjs/ChartJsLineAreaChart.vue";
import ChartJsBarChart from "components/chartjs/ChartJsBarChart.vue";
import ChartJsHorizontalBarChart from "components/chartjs/ChartJsHorizontalBarChart.vue";

export default defineComponent({
  name: 'Chartjs',
  components: {
    ChartJsHorizontalBarChart,
    ChartJsBarChart,
    ChartJsLineAreaChart,
    ChartJsScatterChart,
    ChartJsBubbleChart,
    ChartJsPolarAreaChart,
    ChartJsRadarChart,
    ChartJsLineChart
  }
})
</script>
