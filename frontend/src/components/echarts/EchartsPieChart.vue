<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium">Pie Chart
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
  name: "EchartsPieChart",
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
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b}: {c} ({d}%)'
        },
        legend: {
          top: 'bottom',
          bottom: '5%',
          left: 'center'
        },
        series: [
          {
            name: 'Access source',
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '35%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#fff',
              borderWidth: 2
            },
            label: {
              show: false,
              position: 'center'
            },
            emphasis: {
              label: {
                show: true,
                fontSize: '40',
                fontWeight: 'bold'
              }
            },
            labelLine: {
              show: false
            },
            data: [
              {value: 1048, name: 'Search Engine', itemStyle: {color: '#eb9db3'}},
              {value: 735, name: 'Direct access', itemStyle: {color: '#9b88fa'}},
              {value: 580, name: 'Email marketing', itemStyle: {color: '#00ffff'}},
              {value: 484, name: 'Affiliate Advertising', itemStyle: {color: '#ffe802'}},
              {value: 300, name: 'Video ad', itemStyle: {color: '#00d4bd'}}
            ]
          }
        ]
      }
    },
  }
})
</script>
