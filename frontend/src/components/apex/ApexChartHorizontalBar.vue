<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="flex row items-center">
      <div class="col-lg-8">
        <div class="text-h6 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">Balance</div>
        <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">$74,382.72</div>
      </div>
      <div class="col-lg-4">
        <q-input dense class="float-right" outlined v-model="date" mask="date" :rules="['date']">
          <template v-slot:prepend>
            <q-icon name="event" class="cursor-pointer">
              <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                <q-date v-model="date">
                  <div class="row items-center justify-end">
                    <q-btn v-close-popup label="Close" color="primary" flat/>
                  </div>
                </q-date>
              </q-popup-proxy>
            </q-icon>
          </template>
        </q-input>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none q-mt-none">
      <VueApexCharts
        type="bar"
        height="400"
        :options="chartConfig"
        :series="series"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {defineComponent, ref} from 'vue'

export default defineComponent({
  name: "ApexChartHorizontalBar",
  setup() {
    return {
      series: [{"data": [700, 350, 480, 600, 210, 550, 150]}],
      date: ref('2022-06-09')
    }
  },
  computed: {

    chartConfig() {
      return {
        "chart": {"parentHeightOffset": 0, "toolbar": {"show": false}},
        "colors": ["#00cfe8"],
        "dataLabels": {"enabled": false},
        "plotOptions": {"bar": {"borderRadius": 8, "barHeight": "30%", "horizontal": true, "startingShape": "rounded"}},
        "grid": {"borderColor": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.16)", "xaxis": {"lines": {"show": false}}, "padding": {"top": -10}},
        "yaxis": {"labels": {"style": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.42)", "fontSize": "0.8125rem"}}},
        "xaxis": {
          "axisBorder": {"show": false},
          "axisTicks": {"color":this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.16)"},
          "categories": ["MON, 11", "THU, 14", "FRI, 15", "MON, 18", "WED, 20", "FRI, 21", "MON, 23"],
          "labels": {"style": {"colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" :"rgba(47,43,61,0.42)", "fontSize": "0.8125rem"}}
        }
      }
    }
  }
})
</script>
