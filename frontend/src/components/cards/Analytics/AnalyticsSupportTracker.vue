<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="title" :class="$q.dark.isActive ? 'dark_text' : ''">Issue Resolution Tracker</div>
          </q-item-label>
          <q-item-label>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Last 17 Days</div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-px-lg">
      <div class="row q-col-gutter-lg">
        <div class="col-5">
          <div class="heading" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            164
          </div>
          <div class="sub_heading" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
            Aggregate Tickets
          </div>
          <div class="row q-col-gutter-md q-mt-md">
            <template v-for="ticket in supportTicket">
              <div class="col-12">
                <q-item class="q-pa-none">
                  <q-item-section side>
                    <q-avatar rounded :style="{'background-color':ticket.color}" :text-color="ticket.text_color"
                              size="34px"
                              class="q-mr-sm">
                      <Icon :icon="ticket.avatarIcon" :color="ticket.avatarColor"/>
                    </q-avatar>
                  </q-item-section>
                  <q-item-section>
                    <q-item-label>
                      <div class="base_text" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                        {{ ticket.title }}
                      </div>
                    </q-item-label>
                    <q-item-label class="text-grey-6">{{ ticket.subtitle }}</q-item-label>
                  </q-item-section>
                </q-item>
              </div>
            </template>
          </div>
        </div>
        <div class="col-7">
          <VueApexCharts
            :options="chartOptions"
            :series="series"
            height="340"
          />
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
import {useQuasar} from "quasar";

export default {
  name: "AnalyticsSupportTracker",
  setup() {
    const $q = useQuasar()
    return {
      series: [65],
      $q
    }
  },
  computed: {
    chartOptions() {
      return {
        "labels": ["Completed Issues"],
        "chart": {"type": "radialBar"},
        "plotOptions": {
          "radialBar": {
            "offsetY": 10,
            "startAngle": -140,
            "endAngle": 130,
            "hollow": {"size": "65%"},
            "track": {"background": this.$q.dark.isActive ? "#2b2c3f" : "#fff", "strokeWidth": "100%"},
            "dataLabels": {
              "name": {
                "offsetY": -20,
                "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)",
                "fontSize": "13px",
                "fontWeight": "400",
                "fontFamily": "Public Sans"
              },
              "value": {
                "offsetY": 10,
                "color": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.78)",
                "fontSize": "38px",
                "fontWeight": "400",
                "fontFamily": "Public Sans"
              }
            }
          }
        },
        "colors": ["#7367F0"],
        "fill": {
          "type": "gradient",
          "gradient": {
            "shade": "dark",
            "shadeIntensity": 0.5,
            "gradientToColors": ["#7367F0"],
            "inverseColors": true,
            "opacityFrom": 1,
            "opacityTo": 0.6,
            "stops": [30, 70, 100]
          }
        },
        "stroke": {"dashArray": 10},
        "grid": {"padding": {"top": -20, "bottom": 5}},
        "states": {"hover": {"filter": {"type": "none"}}, "active": {"filter": {"type": "none"}}},
        "responsive": [{"breakpoint": 960, "options": {"chart": {"height": 340}}}]
      }
    },

    supportTicket() {
      return [
        {
          "avatarColor": "#7367F0",
          "avatarIcon": "tabler:ticket",
          "title": "New Support Tickets",
          "subtitle": "142 New Tickets",
          "text_color": "primary",
          "color": this.$q.dark.isActive ? "#3a3c64" : "#e8e7fd"
        },
        {
          "avatarColor": "#00CFE8",
          "avatarIcon": "tabler:circle-check",
          "title": "Open Customer Inquiries",
          "subtitle": "28 Open Tickets",
          "color": this.$q.dark.isActive ? "#51454a" : "#ffefe2",
          "text_color": "warning"
        },
        {
          "avatarColor": "#EA5455",
          "avatarIcon": "tabler:clock",
          "title": "Average Response Time",
          "subtitle": "1 Day Response Time",
          "text_color": "negative",
          "color": this.$q.dark.isActive ? "#4e394b" : "#fde4e3"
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

.sub_heading {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
