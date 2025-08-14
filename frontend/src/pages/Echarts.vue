<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-md">
      <div class="col-12">
        <EchartsLineChart />
      </div>

      <div class="col-12">
        <EchartsBarChart />
      </div>

      <div class="col-6">
        <EchartsPieChart/>
      </div>

      <div class="col-6">
        <EchartsRadarChart/>
      </div>


      <div class="col-12">
        <EchartsScatterChart/>
      </div>

    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import EchartsLineChart from "components/echarts/EchartsLineChart.vue";
import EchartsBarChart from "components/echarts/EchartsBarChart.vue";
import EchartsPieChart from "components/echarts/EchartsPieChart.vue";
import EchartsRadarChart from "components/echarts/EchartsRadarChart.vue";
import EchartsScatterChart from "components/echarts/EchartsScatterChart.vue";

export default defineComponent({
  name: 'Echarts',
  components: {
    EchartsScatterChart,
    EchartsRadarChart,
    EchartsPieChart,
    EchartsBarChart,
    EchartsLineChart
  }
})
</script>
