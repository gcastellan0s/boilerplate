<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section class="q-pb-none">
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-weight-medium title">Assignment Progress</div>
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pa-sm">
      <q-list class="card-list q-pt-sm">
        <q-item class="q-pb-lg"
          v-for="state in monthlyCampaignState"
          :key="state.title"
        >
          <q-item-section side>
            <q-circular-progress
              show-value
                :value="state.percent"
                size="58px"
                :thickness="0.22"
                :color="state.statsColor"
                track-color="grey-3"
                class="q-ml-md"
            >{{state.percent}}%</q-circular-progress>
          </q-item-section>

          <q-item-section class="q-pl-sm">
            <q-item-label class="list_title">
              {{ state.title }}
            </q-item-label>
            <q-item-label caption>
              {{ state.sub_title }}
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <q-chip clickable square icon="navigate_next" class="q-pr-xs"
                    style="background-color: #f3f3f3;color: #737270;" />
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
  </q-card>
</template>

<script>
import {Icon} from "@iconify/vue/dist/iconify";

export default {
  name: "AcademyAssignmentProgress",
  components: {Icon},
  data() {
    return {
      monthlyCampaignState: [
        {
          avatarColor: 'green-1',
          avatarIcon: 'tabler:mail',
          title: 'User experience Design',
          sub_title: '120 Tasks',
          percent: 72,
          stats: '1.2k Views',
          statsColor: 'primary',
        },
        {
          avatarColor: 'light-blue-1',
          avatarIcon: 'tabler:link',
          title: 'Basic fundamentals',
          sub_title: '32 Tasks',
          percent: 48,
          stats: '874 Views',
          statsColor: 'green',
        },
        {
          avatarColor: 'lime-1',
          avatarIcon: 'tabler:click',
          title: 'React native components',
          sub_title: '182 Tasks',
          percent: 15,
          stats: '3.7k Views',
          statsColor: 'negative',
        },
        {
          avatarColor: 'lime-1',
          avatarIcon: 'tabler:click',
          title: 'Basic of music theory',
          sub_title: '56 Tasks',
          percent: 24,
          stats: '2.5k Views',
          statsColor: 'info',
        }
      ],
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
