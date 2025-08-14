<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="text-weight-medium title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Visit Sources
            </div>
          </q-item-label>
          <q-item-label>
            <div class="col-12 sub_title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
              38.4k Visitors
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
          v-for="state in sourceVisits"
          :key="state.title"
        >
          <q-item-section side>
            <q-avatar
              size="34" rounded
              :style="{'background-color':$q.dark.isActive ?'#42465a':'#f1f1f2'}"
            >
              <Icon :icon="state.avatarIcon"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ state.title }}
              <div class="text-grey-6 text-caption">{{ state.subtitle }}</div>
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <span
              :class="`font-weight-medium text-${state.statsColor}`">
              <span class="font-weight-bold">{{ state.stats }}</span>

              <q-chip dense square color="grey-2" text-color="orange" class="q-ml-md">
                  {{ state.profitLoss }}
              </q-chip>
            </span>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  name: "AnalyticsSourceVisits",
  data() {
    return {
      sourceVisits: [
        {
          "avatarIcon": "tabler-shadow",
          "title": "Direct Clicks",
          "subtitle": "Clicks from Direct Links",
          "stats": "1,200",
          "profitLoss": 4.2
        },
        {
          "avatarIcon": "tabler-globe",
          "title": "Social Media",
          "subtitle": "Traffic from Social Channels",
          "stats": "31,500",
          "profitLoss": 8.2
        },
        {
          "avatarIcon": "tabler-mail",
          "title": "Email Campaign",
          "subtitle": "Results from Email Campaigns",
          "stats": "893",
          "profitLoss": 2.4
        },
        {
          "avatarIcon": "tabler-external-link",
          "title": "Referral Visits",
          "subtitle": "Visits from Referral Sources",
          "stats": "342",
          "profitLoss": -0.4
        },
        {
          "avatarIcon": "tabler-discount-2",
          "title": "Online Advertising",
          "subtitle": "Results from Google Ads",
          "stats": "2,150",
          "profitLoss": 9.1
        },
        {
          "avatarIcon": "tabler-star",
          "title": "Other Sources",
          "subtitle": "Traffic from Various Sources",
          "stats": "12,500",
          "profitLoss": 6.2
        }
      ]
    }
  }
}
</script>
