<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium">Radar Chart
        </div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <IEcharts :key="$q.dark.isActive?'dark':'lite'" :theme="$q.dark.isActive?'dark':'lite'" style="height: 400px;"
                :option="options" :autoresize="true"></IEcharts>
    </q-card-section>
  </q-card>
</template>

<script>
import {defineComponent} from 'vue';
import IEcharts from "vue-echarts";
import {useQuasar} from "quasar";
import * as echarts from 'echarts';

export default defineComponent({
  name: "EchartsRadarChart",
  components: {
    IEcharts
  },
  setup() {
    const $q = useQuasar()
    return {
      $q
    }
  },
  computed: {

    options() {
      return {
        backgroundColor: 'transparent',
        legend: {
          data: ['Allocated Budget', 'Actual Spending'],
          bottom: 5,
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '10%',
          top: '5%',
          containLabel: true
        },
        radar: {
          // shape: 'circle',
          indicator: [
            {name: 'Sales', max: 6500},
            {name: 'Administration', max: 16000},
            {name: 'Information Technology', max: 30000},
            {name: 'Customer Support', max: 38000},
            {name: 'Development', max: 52000},
            {name: 'Marketing', max: 25000}
          ],
          center: ['55%', '40%'],
        },
        series: [
          {
            name: 'Budget vs spending',
            type: 'radar',
            data: [
              {
                value: [4200, 3000, 20000, 35000, 50000, 18000],
                name: 'Allocated Budget'
              },
              {
                value: [5000, 14000, 28000, 26000, 42000, 21000],
                name: 'Actual Spending'
              }
            ]
          }
        ]
      }
    },
  }
})
</script>
