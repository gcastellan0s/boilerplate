<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-12">
        <div class="text-h6 text-weight-medium">Bar Chart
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
  name: "EchartsBarChart",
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
          bottom: 5,
        },
        tooltip: {},
        dataset: {
          source: [
            ['product', '2015', '2016', '2017', '2018','2019'],
            ['Matcha Latte', 43.3, 85.8, 93.7, 108, 30],
            ['Milk Tea', 83.1, 73.4, 55.1, 103, 40],
            ['Cheese Cocoa', 86.4, 65.2, 82.5, 80, 60],
            ['Walnut Brownie', 72.4, 53.9, 39.1, 50, 17]
          ]
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '10%',
          top: '5%',
          containLabel: true
        },
        xAxis: {type: 'category'},
        yAxis: {},
        // Declare several bar series, each will be mapped
        // to a column of dataset.source by default.
        series: [
          {
            type: 'bar',
            itemStyle: {
              borderRadius: [18, 18, 0, 0]
            },
            color: '#826af9'
          },
          {
            type: 'bar',
            itemStyle: {
              borderRadius: [18, 18, 0, 0]
            },
            color: '#d3b0ff'
          },
          {
            type: 'bar',
            itemStyle: {
              borderRadius: [18, 18, 0, 0]
            },
            color: '#f8d3ff'
          },
          {
            type: 'bar',
            itemStyle: {
              borderRadius: [18, 18, 0, 0]
            },
            color: '#ffacc4'
          },
          {
            type: 'bar',
            itemStyle: {
              borderRadius: [18, 18, 0, 0]
            },
            color: '#07e7ce'
          },
        ]
      }
    }
  }
})
</script>
