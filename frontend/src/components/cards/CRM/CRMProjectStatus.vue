<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="title" :class="$q.dark.isActive ? 'dark_text' : ''">Project Progress</div>
          </q-item-label>
          <q-item-label>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">April 2022 Report</div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>

    <q-card-section class="q-pa-sm">
      <q-list class="card-list">
        <q-item
        >
          <q-item-section side>
            <q-avatar rounded
                      size="24"
                      :style="{'background-color':$q.dark.isActive ?'#314d63' : '#e1f8fc'}" text-color="info"
            >
              <Icon :icon="avatarIcon"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ earnings }}
            </q-item-label>
            <q-item-label caption :class="$q.dark.isActive ? 'dark_text' : ''">
              Earnings
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <span class="font-weight-medium text-positive">+{{ earningPercent }}%</span>
          </q-item-section>
        </q-item>
        <VueApexCharts
          :options="chartOptions"
          :series="series"
          height="230"
        />
        <q-item
          v-for="project in projectStatuses"
          :key="project.name"
        >

          <q-item-section>
            <q-item-label class="list_title">
              {{ project.name }}
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <div
              :class="`font-weight-medium ${project.profitLoss > 0 ? 'text-positive' : 'text-red'}`">
              <span class="font-weight-bold q-mr-md"
                    :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ project.stats }}</span>
              <span>
                <span v-if="project.profitLoss >= 0">+</span>
                <span v-if="project.profitLoss < 0">-</span>
              </span>
              <span class="font-weight-bold">{{ Math.abs(project.profitLoss) }}</span>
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
  name: "CRMProjectStatus",
  components: {Icon},
  data() {
    return {
      chartOptions: {
        "chart": {"type": "area", "toolbar": false},
        "markers": {"strokeColor": "transparent"},
        "dataLabels": {"enabled": false},
        "grid": {"show": false, "padding": {"left": -10, "right": -10}},
        "stroke": {"width": 3, "curve": "straight"},
        "colors": ["#FF9F43"],
        "fill": {"type": "gradient", "gradient": {"opacityFrom": 0.6, "opacityTo": 0.15, "stops": [0, 95, 100]}},
        "xaxis": {
          "labels": {"show": false},
          "axisBorder": {"show": false},
          "axisTicks": {"show": false},
          "lines": {"show": false}
        },
        "yaxis": {"labels": {"show": false}, "min": 1000, "max": 6000, "tickAmount": 5},
        "tooltip": {"enabled": false}
      },
      series: [{"data": [2000, 2000, 4000, 4000, 3050, 3050, 2000, 2000, 3050, 3050, 4700, 4700, 2750, 2750, 5700, 5700]}],
      earnings: "$41,742",
      earningPercent: 45.2,
      avatarColor: 'deep-orange-1',
      avatarIcon: 'tabler:currency-dollar',
      projectStatuses: [
        {
          "name": "Contributions",
          "stats": "$835.10",
          "profitLoss": -154.88
        },
        {
          "name": "Audio Shows",
          "stats": "$2,635.27",
          "profitLoss": 629.42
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
