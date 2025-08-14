<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="title" :class="$q.dark.isActive ? 'dark_text' : ''">Browser States</div>
          </q-item-label>
          <q-item-label>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Counter April 2022</div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pa-sm">
      <q-list class="card-list">
        <q-item class="q-mt-sm"
                v-for="state in browserStates"
                :key="state.name"
        >
          <q-item-section side>
            <q-avatar
              size="24"
            >
              <img :src="state.browserImage" alt="Avatar"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ state.name }}
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <span
              class="font-weight-medium">
              <span class="font-weight-medium text-subtitle1"
                    :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ state.percentage }}%</span>
              <span class="font-weight-bold"><q-circular-progress
                :value="state.percentage"
                size="32px"
                :thickness="0.22"
                :color="state.color"
                track-color="grey-3"
                class="q-ml-md"
              /></span>
            </span>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
  </q-card>
</template>

<script>
import brave from '../../../assets/logos/brave.png'
import chrome from '../../../assets/logos/chrome.png'
import firefox from '../../../assets/logos/firefox.png'
import internetExplorer from '../../../assets/logos/internet-explorer.png'
import operaMini from '../../../assets/logos/opera-mini.png'
import safari from '../../../assets/logos/safari.png'
import {Icon} from "@iconify/vue/dist/iconify";

export default {
  name: "CRMBrowserStates",
  components: {Icon},
  data() {
    return {
      browserStates: [
        {
          "browserImage": chrome,
          "name": "Google Chrome",
          "color": "grey",
          "percentage": 91.2,
          "spinnerColor": "positive"
        },
        {
          "browserImage": safari,
          "name": "Apple Safari",
          "color": "green",
          "percentage": 72.8,
          "spinnerColor": "positive"
        },
        {
          "browserImage": firefox,
          "name": "Mozilla Firefox",
          "color": "primary",
          "percentage": 38.1,
          "spinnerColor": "negative"
        },
        {
          "browserImage": operaMini,
          "name": "Opera Mini",
          "color": "red",
          "percentage": 81.5,
          "spinnerColor": "positive"
        },
        {
          "browserImage": internetExplorer,
          "name": "Internet Explorer",
          "color": "info",
          "percentage": 63.7,
          "spinnerColor": "negative"
        },
        {
          "browserImage": brave,
          "name": "Brave",
          "color": "orange",
          "percentage": 47.9,
          "spinnerColor": "positive"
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
