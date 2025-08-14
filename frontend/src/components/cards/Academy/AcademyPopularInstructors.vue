<template>
  <q-card style="height: 100%" class="card_style no-shadow box q-pa-none q-ma-none" bordered>
    <q-card-section class="q-pb-none">
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-weight-medium title">Popular
              Instructors
            </div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense class="text-grey-6" icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-py-sm q-px-none">
      <q-list class="card-list">
        <q-separator/>
        <q-item
          class="q-mt-none"
        >
          <q-item-section>
            <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              INSTRUCTORS
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              COURSES
            </q-item-label>
          </q-item-section>
        </q-item>
        <q-separator/>
        <q-item
          v-for="state in popularInstructors"
          :key="state.title"
          class="q-mt-none"
        >
          <q-item-section side>
            <q-avatar
              size="34"
            >
              <img :src="state.avatarImg" alt=""/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              {{ state.title }}
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'"> {{ state.sub_title }}</div>
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <span
              :class="`font-weight-medium text-${state.statsColor}`">
              <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                    class="font-weight-medium text-subtitle1">{{ state.count }}</span>
            </span>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
  </q-card>
</template>

<script>
import {Icon} from "@iconify/vue/dist/iconify";

export default {
  name: "AcademyPopularInstructors",
  components: {Icon},
  data() {
    return {
      popularInstructors: [
        {
          avatarColor: 'green-1',
          avatarImg: new URL("../../../assets/avatars/avatar-5.png", import.meta.url).href,
          title: 'Maven Analytics',
          sub_title: 'Business Intelligence',
          count: '33',
        },
        {
          avatarColor: 'light-blue-1',
          avatarImg: new URL("../../../assets/avatars/avatar-4.png", import.meta.url).href,
          title: 'Zsazsa McCleverty',
          sub_title: 'Digital Marketing',
          count: '52',
        },
        {
          avatarColor: 'lime-1',
          avatarImg: new URL("../../../assets/avatars/avatar-3.png", import.meta.url).href,
          title: 'Nathan Wagner',
          sub_title: 'UI/UX Design',
          count: '12',
        },
        {
          avatarColor: 'lime-1',
          avatarImg: new URL("../../../assets/avatars/avatar-2.png", import.meta.url).href,
          title: 'Emma Bowen',
          sub_title: 'React Native',
          count: '8',
        }
      ],
      data: {
        series: [ { "data": [ 40, 95, 60, 45, 90, 50, 75 ] } ],
        chartOptions: { "chart": { "type": "bar", "toolbar": { "show": false } }, "tooltip": { "enabled": false }, "plotOptions": { "bar": { "barHeight": "60%", "columnWidth": "60%", "startingShape": "rounded", "endingShape": "rounded", "borderRadius": 4, "distributed": true } }, "grid": { "show": false, "padding": { "top": -20, "bottom": 0, "left": -10, "right": -10 } }, "colors": [ "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240, 1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)" ], "dataLabels": { "enabled": false }, "legend": { "show": false }, "xaxis": { "categories": [ "Mo", "Tu", "We", "Th", "Fr", "Sa", "Su" ], "axisBorder": { "show": false }, "axisTicks": { "show": false }, "labels": { "style": { "colors": "rgba(47,43,61,0.42)", "fontSize": "13px" } }, "convertedCatToNumeric": false }, "yaxis": { "labels": { "show": false } } },
      }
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

.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
