<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="title" :class="$q.dark.isActive ? 'dark_text' : ''">Aggregate Earnings</div>
          </q-item-label>
          <q-item-label>
            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="heading">
              87%
              <q-chip dense square color="grey-2" text-color="orange">
                ^25.8%
              </q-chip>
            </div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-py-none">
      <VueApexCharts
        :options="chartOptions"
        :series="series"
        height="210"
        class=""
      />
    </q-card-section>
    <q-card-section class="q-py-none">
      <q-list class="card-list">
        <q-item
          v-for="earning in totalEarnings"
          :key="earning.title"
        >
          <q-item-section side>
            <q-avatar
              size="34" rounded
              :style="{'background-color':earning.color}" :text-color="earning.text_color"
            >
              <Icon :icon="earning.avatar" alt="Avatar"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ earning.title }}
            </q-item-label>
            <q-item-label caption :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ earning.subtitle }}
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <div class="text-positive">
              <span class="font-weight-bold">{{ earning.earning }}</span>
            </div>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
  </q-card>
</template>

<script>
import {Icon} from "@iconify/vue/dist/iconify";

export default {
  name: "AnalyticsTotalEarning",
  components: {Icon},
  data() {
    return {
      chartOptions: {
        "chart": {"parentHeightOffset": 0, "stacked": true, "type": "bar", "toolbar": {"show": false}},
        "tooltip": {"enabled": false},
        "legend": {"show": false},
        "plotOptions": {
          "bar": {
            "horizontal": false,
            "columnWidth": "18%",
            "borderRadius": 5,
            "startingShape": "rounded",
            "endingShape": "rounded"
          }
        },
        "colors": ["rgba(115,103,240, 1)", "rgba(168,170,174, 1)"],
        "dataLabels": {"enabled": false},
        "grid": {"show": false, "padding": {"top": -40, "bottom": -20, "left": -10, "right": -2}},
        "xaxis": {
          "labels": {"show": false, color: 'white'},
          "axisTicks": {"show": false},
          "axisBorder": {"show": false},
          "convertedCatToNumeric": false
        },
        "yaxis": {"labels": {"show": false}},
        "responsive": [{
          "breakpoint": 1468,
          "options": {"plotOptions": {"bar": {"columnWidth": "22%"}}}
        }, {
          "breakpoint": 1197,
          "options": {"chart": {"height": 228}, "plotOptions": {"bar": {"borderRadius": 8, "columnWidth": "26%"}}}
        }, {
          "breakpoint": 783,
          "options": {"chart": {"height": 232}, "plotOptions": {"bar": {"borderRadius": 6, "columnWidth": "28%"}}}
        }, {"breakpoint": 589, "options": {"plotOptions": {"bar": {"columnWidth": "16%"}}}}, {
          "breakpoint": 520,
          "options": {"plotOptions": {"bar": {"borderRadius": 6, "columnWidth": "18%"}}}
        }, {
          "breakpoint": 426,
          "options": {"plotOptions": {"bar": {"borderRadius": 5, "columnWidth": "20%"}}}
        }, {"breakpoint": 381, "options": {"plotOptions": {"bar": {"columnWidth": "24%"}}}}],
        "states": {"hover": {"filter": {"type": "none"}}, "active": {"filter": {"type": "none"}}}
      },
      series: [
        {
          name: 'Earning',
          data: [
            15,
            10,
            20,
            8,
            12,
            18,
            12,
            5,
          ],
        },
        {
          name: 'Expense',
          data: [
            -7,
            -10,
            -7,
            -12,
            -6,
            -9,
            -5,
            -8,
          ],
        },
      ],
    }
  },
  computed: {
    totalEarnings() {
      return [
        {
          "avatar": "tabler:currency-dollar",
          "avatarColor": this.$q.dark.isActive ? "light-blue-9" : "light-blue-2",
          "title": "Gross Sales",
          "subtitle": "Total Sales",
          "earning": "+$98",
          "text_color": "primary",
          "color": this.$q.dark.isActive ? "#3a3c64" : "#e8e7fd"
        },
        {
          "avatar": "tabler:brand-paypal",
          "avatarColor": this.$q.dark.isActive ? "grey-9" : "grey-2",
          "title": "Total Revenue",
          "subtitle": "Payment Received",
          "earning": "+$126",
          "color": this.$q.dark.isActive ? "#51454a" : "#ffefe2",
          "text_color": "warning"
        }
      ]

    }
  }
}
</script>

<style scoped>

.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}

.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}


.heading {
  font-weight: 500 !important;
  font-size: 2.375rem;
  line-height: 3.25rem;
}
</style>
