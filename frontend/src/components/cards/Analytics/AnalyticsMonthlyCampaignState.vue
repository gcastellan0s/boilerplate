<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="title" :class="$q.dark.isActive ? 'dark_text' : ''">Monthly Marketing Performance</div>
          </q-item-label>
          <q-item-label>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">4,210 Social Visitor</div>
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
          v-for="state in monthlyCampaignState"
          :key="state.title"
        >
          <q-item-section side>
            <q-avatar
              size="34" rounded
              :style="{'background-color':state.color}" :text-color="state.text_color"
            >
              <Icon :icon="state.avatarIcon"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ state.title }}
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
  </q-card>
</template>

<script>
import {Icon} from "@iconify/vue/dist/iconify";

export default {
  name: "AnalyticsMonthlyCampaignState",
  components: {Icon},
  computed: {
    monthlyCampaignState() {
      return [
        {
          "avatarColor": this.$q.dark.isActive ? "green-10" : "green-1",
          "avatarIcon": "tabler:mail",
          "title": "Email Messages",
          "count": "12,346",
          "stats": "0.3%",
          "color": this.$q.dark.isActive ? "#324b50" : "#e1f6e8",
          "text_color": "positive"
        },
        {
          "avatarColor": this.$q.dark.isActive ? "light-blue-10" : "light-blue-1",
          "avatarIcon": "tabler:link",
          "title": "Emails Opened",
          "count": "8,734",
          "stats": "2.1%",
          "text_color": "info",
          "color": this.$q.dark.isActive ? "#314d63" : "#e1f8fc"
        },
        {
          "avatarColor": this.$q.dark.isActive ? "lime-10" : "lime-1",
          "avatarIcon": "tabler:click",
          "title": "Links Clicked",
          "count": "967",
          "stats": "1.4%",
          "text_color": "negative",
          "color": this.$q.dark.isActive ? "#4e394b" : "#fde4e3"
        },
        {
          "avatarColor": this.$q.dark.isActive ? "green-10" : "green-1",
          "avatarIcon": "tabler:users",
          "title": "Subscribers",
          "count": "345",
          "stats": "8.5%",
          "statsColor": "positive",
          "text_color": "info",
          "color": this.$q.dark.isActive ? "#314d63" : "#e1f8fc"
        },
        {
          "avatarColor": this.$q.dark.isActive ? "lime-10" : "secondary",
          "avatarIcon": "tabler:alert-triangle",
          "title": "Complaints",
          "count": "10",
          "stats": "1.5%",
          "text_color": "negative",
          "color": this.$q.dark.isActive ? "#4e394b" : "#fde4e3"
        },
        {
          "avatarColor": this.$q.dark.isActive ? "deep-orange-10" : "deep-orange-1",
          "avatarIcon": "tabler:ban",
          "title": "Unsubscribers",
          "count": "86",
          "stats": "0.8%",
          "color": this.$q.dark.isActive ? "#51454a" : "#ffefe2",
          "text_color": "warning"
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
