<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-lg-12">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">Daily Sales States</div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <VueApexCharts
        type="heatmap"
        height="400"
        :options="chartConfig"
        :series="series"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {defineComponent} from 'vue'

export default defineComponent({
  name: "ApexChartDailySalesStates",
  setup() {
    return {
      series: [{
        "name": "SUN",
        "data": [{"x": "w1", "y": 32}, {"x": "w2", "y": 58}, {"x": "w3", "y": 28}, {"x": "w4", "y": 17}, {
          "x": "w5",
          "y": 24
        }, {"x": "w6", "y": 52}, {"x": "w7", "y": 35}, {"x": "w8", "y": 43}, {"x": "w9", "y": 55}, {
          "x": "w10",
          "y": 15
        }, {"x": "w11", "y": 32}, {"x": "w12", "y": 52}, {"x": "w13", "y": 21}, {"x": "w14", "y": 56}, {
          "x": "w15",
          "y": 41
        }, {"x": "w16", "y": 51}, {"x": "w17", "y": 55}, {"x": "w18", "y": 3}, {"x": "w19", "y": 19}, {
          "x": "w20",
          "y": 13
        }, {"x": "w21", "y": 13}, {"x": "w22", "y": 60}, {"x": "w23", "y": 19}, {"x": "w24", "y": 0}]
      }, {
        "name": "MON",
        "data": [{"x": "w1", "y": 6}, {"x": "w2", "y": 56}, {"x": "w3", "y": 44}, {"x": "w4", "y": 3}, {
          "x": "w5",
          "y": 30
        }, {"x": "w6", "y": 14}, {"x": "w7", "y": 14}, {"x": "w8", "y": 47}, {"x": "w9", "y": 54}, {
          "x": "w10",
          "y": 49
        }, {"x": "w11", "y": 19}, {"x": "w12", "y": 17}, {"x": "w13", "y": 48}, {"x": "w14", "y": 41}, {
          "x": "w15",
          "y": 30
        }, {"x": "w16", "y": 56}, {"x": "w17", "y": 42}, {"x": "w18", "y": 27}, {"x": "w19", "y": 17}, {
          "x": "w20",
          "y": 29
        }, {"x": "w21", "y": 24}, {"x": "w22", "y": 28}, {"x": "w23", "y": 21}, {"x": "w24", "y": 13}]
      }, {
        "name": "TUE",
        "data": [{"x": "w1", "y": 9}, {"x": "w2", "y": 13}, {"x": "w3", "y": 16}, {"x": "w4", "y": 17}, {
          "x": "w5",
          "y": 60
        }, {"x": "w6", "y": 27}, {"x": "w7", "y": 21}, {"x": "w8", "y": 7}, {"x": "w9", "y": 22}, {
          "x": "w10",
          "y": 58
        }, {"x": "w11", "y": 37}, {"x": "w12", "y": 27}, {"x": "w13", "y": 33}, {"x": "w14", "y": 33}, {
          "x": "w15",
          "y": 31
        }, {"x": "w16", "y": 37}, {"x": "w17", "y": 23}, {"x": "w18", "y": 37}, {"x": "w19", "y": 48}, {
          "x": "w20",
          "y": 29
        }, {"x": "w21", "y": 58}, {"x": "w22", "y": 9}, {"x": "w23", "y": 8}, {"x": "w24", "y": 26}]
      }, {
        "name": "WED",
        "data": [{"x": "w1", "y": 31}, {"x": "w2", "y": 27}, {"x": "w3", "y": 48}, {"x": "w4", "y": 29}, {
          "x": "w5",
          "y": 26
        }, {"x": "w6", "y": 29}, {"x": "w7", "y": 0}, {"x": "w8", "y": 1}, {"x": "w9", "y": 46}, {
          "x": "w10",
          "y": 27
        }, {"x": "w11", "y": 16}, {"x": "w12", "y": 29}, {"x": "w13", "y": 50}, {"x": "w14", "y": 37}, {
          "x": "w15",
          "y": 30
        }, {"x": "w16", "y": 24}, {"x": "w17", "y": 52}, {"x": "w18", "y": 47}, {"x": "w19", "y": 41}, {
          "x": "w20",
          "y": 0
        }, {"x": "w21", "y": 60}, {"x": "w22", "y": 14}, {"x": "w23", "y": 26}, {"x": "w24", "y": 45}]
      }, {
        "name": "THU",
        "data": [{"x": "w1", "y": 8}, {"x": "w2", "y": 56}, {"x": "w3", "y": 33}, {"x": "w4", "y": 0}, {
          "x": "w5",
          "y": 19
        }, {"x": "w6", "y": 23}, {"x": "w7", "y": 26}, {"x": "w8", "y": 12}, {"x": "w9", "y": 26}, {
          "x": "w10",
          "y": 4
        }, {"x": "w11", "y": 4}, {"x": "w12", "y": 28}, {"x": "w13", "y": 20}, {"x": "w14", "y": 54}, {
          "x": "w15",
          "y": 30
        }, {"x": "w16", "y": 50}, {"x": "w17", "y": 31}, {"x": "w18", "y": 10}, {"x": "w19", "y": 11}, {
          "x": "w20",
          "y": 16
        }, {"x": "w21", "y": 55}, {"x": "w22", "y": 8}, {"x": "w23", "y": 40}, {"x": "w24", "y": 34}]
      }, {
        "name": "FRI",
        "data": [{"x": "w1", "y": 31}, {"x": "w2", "y": 59}, {"x": "w3", "y": 27}, {"x": "w4", "y": 12}, {
          "x": "w5",
          "y": 40
        }, {"x": "w6", "y": 49}, {"x": "w7", "y": 50}, {"x": "w8", "y": 50}, {"x": "w9", "y": 44}, {
          "x": "w10",
          "y": 1
        }, {"x": "w11", "y": 12}, {"x": "w12", "y": 31}, {"x": "w13", "y": 53}, {"x": "w14", "y": 9}, {
          "x": "w15",
          "y": 37
        }, {"x": "w16", "y": 43}, {"x": "w17", "y": 22}, {"x": "w18", "y": 31}, {"x": "w19", "y": 32}, {
          "x": "w20",
          "y": 31
        }, {"x": "w21", "y": 20}, {"x": "w22", "y": 57}, {"x": "w23", "y": 31}, {"x": "w24", "y": 9}]
      }, {
        "name": "SAT",
        "data": [{"x": "w1", "y": 36}, {"x": "w2", "y": 60}, {"x": "w3", "y": 7}, {"x": "w4", "y": 46}, {
          "x": "w5",
          "y": 8
        }, {"x": "w6", "y": 36}, {"x": "w7", "y": 24}, {"x": "w8", "y": 41}, {"x": "w9", "y": 21}, {
          "x": "w10",
          "y": 13
        }, {"x": "w11", "y": 31}, {"x": "w12", "y": 12}, {"x": "w13", "y": 14}, {"x": "w14", "y": 56}, {
          "x": "w15",
          "y": 19
        }, {"x": "w16", "y": 14}, {"x": "w17", "y": 43}, {"x": "w18", "y": 52}, {"x": "w19", "y": 4}, {
          "x": "w20",
          "y": 26
        }, {"x": "w21", "y": 54}, {"x": "w22", "y": 30}, {"x": "w23", "y": 10}, {"x": "w24", "y": 0}]
      }],
    }
  },
  computed: {

    chartConfig() {
      return {
        "chart": {"parentHeightOffset": 0, "toolbar": {"show": false}},
        "dataLabels": {"enabled": false},
        "stroke": {"colors": [this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"#fff"]},
        "legend": {
          "position": "bottom",
          "fontSize": "13px",
          "labels": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.68)"},
          "markers": {"offsetY": 0, "offsetX": -3},
          "itemMargin": {"vertical": 3, "horizontal": 10}
        },
        "plotOptions": {
          "heatmap": {
            "enableShades": false,
            "colorScale": {
              "ranges": [{"to": 10, "from": 0, "name": "0-10", "color": "#b9b3f8"}, {
                "to": 20,
                "from": 11,
                "name": "10-20",
                "color": "#aba4f6"
              }, {"to": 30, "from": 21, "name": "20-30", "color": "#9d95f5"}, {
                "to": 40,
                "from": 31,
                "name": "30-40",
                "color": "#8f85f3"
              }, {"to": 50, "from": 41, "name": "40-50", "color": "#8176f2"}, {
                "to": 60,
                "from": 51,
                "name": "50-60",
                "color": "#7367f0"
              }]
            }
          }
        },
        "grid": {"padding": {"top": -20}},
        "yaxis": {
          "labels": {
            "style": {
              "colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)",
              "fontSize": "0.8125rem"
            }
          }
        },
        "xaxis": {"labels": {"show": false}, "axisTicks": {"show": false}, "axisBorder": {"show": false}}
      }
    }
  }
})
</script>
