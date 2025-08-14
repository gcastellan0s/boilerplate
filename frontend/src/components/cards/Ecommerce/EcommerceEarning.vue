<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="text-weight-medium title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Financial
              Statements
            </div>
          </q-item-label>
          <q-item-label>
            <div class="col-12 sub_title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Weekly Income Snapshot
            </div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense class="text-grey-6" icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pa-sm">
      <q-list class="card-list">
        <q-item
          v-for="state in monthlyCampaignState"
          :key="state.title"
        >
          <q-item-section side>
            <q-avatar
              size="34" rounded
              :color="state.avatarColor"
            >
              <Icon :icon="state.avatarIcon"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ state.title }}
              <div class="text-grey-6 text-caption">{{ state.sub_title }}</div>
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <span
              :class="`font-weight-medium text-${state.statsColor}`">
              <span class="font-weight-medium q-mr-md text-subtitle1"
                    :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ state.count }}</span>
              <span class="font-weight-bold">{{ state.stats }}</span>
            </span>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
    <q-card-section class="q-px-lg">
      <VueApexCharts
        :series="data.series"
        :options="data.chartOptions"
        :height="220"
      />
    </q-card-section>
  </q-card>
</template>

<script>
import {Icon} from "@iconify/vue/dist/iconify";

export default {
  name: "EcommerceEarning",
  components: {Icon},
  computed: {
    data() {
      return {
        series: [{"data": [40, 95, 60, 45, 90, 50, 75]}],
        chartOptions: {
          "chart": {"type": "bar", "toolbar": {"show": false}},
          "tooltip": {"enabled": false},
          "plotOptions": {
            "bar": {
              "barHeight": "60%",
              "columnWidth": "60%",
              "startingShape": "rounded",
              "endingShape": "rounded",
              "borderRadius": 4,
              "distributed": true
            }
          },
          "grid": {"show": false, "padding": {"top": -20, "bottom": 0, "left": -10, "right": -10}},
          "colors": ["rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240, 1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)"],
          "dataLabels": {"enabled": false},
          "legend": {"show": false},
          "xaxis": {
            "categories": ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
            "axisBorder": {"show": false},
            "axisTicks": {"show": false},
            "labels": {
              "style": {
                "colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)",
                "fontSize": "13px"
              }
            },
            "convertedCatToNumeric": false
          },
          "yaxis": {"labels": {"show": false}}
        },
      }
    },
    monthlyCampaignState() {
      return [
        {
          avatarColor: this.$q.dark.isActive ? 'green-10' : 'green-1',
          avatarIcon: 'tabler:mail',
          title: 'Net Earnings',
          sub_title: '12.4k Units Sold',
          count: '$1,619',
          stats: '18.6%',
          statsColor: 'positive',
        },
        {
          avatarColor: this.$q.dark.isActive ? 'light-blue-10' : 'light-blue-1',
          avatarIcon: 'tabler:link',
          title: 'Total Revenue',
          sub_title: 'Sales, Affiliation',
          count: '$3,571',
          stats: '39.6%',
          statsColor: 'positive',
        },
        {
          avatarColor: this.$q.dark.isActive ? 'lime-10' : 'lime-1',
          avatarIcon: 'tabler:click',
          title: 'Total Expenditures',
          sub_title: 'Advertising, Marketing',
          count: '$430',
          stats: '52.8%',
          statsColor: 'positive',
        }
      ]
    }
  }
}
</script>

<style scoped>
.list_title {
  font-size: 0.9375rem;
}

.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}

.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}
</style>
