<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="title" :class="$q.dark.isActive ? 'dark_text' : ''">Summary of Weekly Earnings</div>
          </q-item-label>
          <q-item-label>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Income Statements</div>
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
            $468
            <q-chip dense square color="grey-2" text-color="orange">
              +4.2%
            </q-chip>
          </div>
          <div class="sub_heading text-grey-6">
            Provide a comparison of this week to the previous week
          </div>
        </div>
        <div class="col-7">
          <VueApexCharts
            :options="chartOptions"
            :series="series"
            height="190"
          />
        </div>
      </div>
    </q-card-section>
    <q-card-section class="q-pt-none">
      <q-card class="no-shadow card_style fit" bordered>
        <div class="row q-col-gutter-md q-pa-md">
          <template v-for="report in items">
            <div class="col-4">
              <div class="base_text" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                <q-avatar rounded :style="{'background-color':report.color}" :text-color="report.text_color"
                          size="30px"
                          class="q-mr-sm">
                  <Icon :icon="report.icon"/>
                </q-avatar>
                {{ report.title }}
              </div>
              <div class="text-h6 q-ml-sm q-mt-xs" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                {{ report.amount }}
              </div>
              <div class="text-h6 q-ml-sm q-mt-xs" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                <q-linear-progress
                  :value="report.progress/100" :style="{color: report.text_color}"
                />
              </div>
            </div>
          </template>
        </div>
      </q-card>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  name: "AnalyticsEarningReportsWeeklyOverview",
  setup() {
    return {
      series: [{"data": [40, 65, 50, 45, 90, 55, 70]}],
      earningsReports: [
        {
          color: '#7367F0',
          icon: 'tabler:currency-dollar',
          title: 'Income',
          amount: '$3345.69',
          progress: '105',
        },
        {
          color: '#00CFE8',
          icon: 'tabler:chart-pie-2',
          title: 'Financial gain',
          amount: '$236.34',
          progress: '56',
        },
        {
          color: '#EA5455',
          icon: 'tabler:brand-paypal',
          title: 'Spending',
          amount: '$74.19',
          progress: '45',
        },
      ]
    }
  },
  computed: {
    chartOptions() {
      return {
        "chart": {"parentHeightOffset": 0, "type": "bar", "toolbar": {"show": false}},
        "plotOptions": {
          "bar": {
            "barHeight": "60%",
            "columnWidth": "55%",
            "startingShape": "rounded",
            "endingShape": "rounded",
            "borderRadius": 4,
            "distributed": true
          }
        },
        "grid": {"show": false, "padding": {"top": -30, "bottom": 0, "left": -10, "right": -10}},
        "colors": ["rgba(115,103,240,0.14)", "rgba(115,103,240,0.14)", "rgba(115,103,240,0.14)", "rgba(115,103,240,0.14)", "rgba(115,103,240, 1)", "rgba(115,103,240,0.14)", "rgba(115,103,240,0.14)"],
        "dataLabels": {"enabled": false},
        "legend": {"show": false},
        "xaxis": {
          "categories": ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
          "axisBorder": {"show": false},
          "axisTicks": {"show": false},
          "labels": {
            "style": {
              "colors":
                this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)",
              "fontSize": "13px",
              "fontFamily": "Public Sans"
            }
          },
          "convertedCatToNumeric": false
        },
        "yaxis": {"labels": {"show": false}},
        "tooltip": {"enabled": false},
        "responsive": [{"breakpoint": 1025, "options": {"chart": {"height": 199}}}]
      }
    },
    items() {
      return [
        {
          text_color: 'primary',
          color: this.$q.dark.isActive ? '#3a3c64' : '#e8e7fd',
          icon: 'tabler:currency-dollar',
          title: 'Income',
          amount: '$3345.69',
          progress: '105',
        },
        {

          text_color: 'info',
          color: this.$q.dark.isActive ? '#314d63' : '#e1f8fc',
          icon: 'tabler:chart-pie-2',
          title: 'Financial gain',
          amount: '$236.34',
          progress: '56',
        },
        {
          text_color: 'negative',
          color: this.$q.dark.isActive ? '#4e394b' : '#fde4e3',
          icon: 'tabler:brand-paypal',
          title: 'Spending',
          amount: '$74.19',
          progress: '45',
        },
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

.base_text {
  font-weight: 500 !important;
  font-size: 0.9375rem;
  line-height: 1.3125rem;
}
</style>
