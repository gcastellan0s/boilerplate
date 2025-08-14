<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-weight-medium title">Teams
            </div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense class="text-grey-6" icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-px-sm q-pt-none">
      <q-list class="card-list">
        <q-item
          v-for="team in UserTeams"
          :key="team.title"
        >
          <q-item-section side>
            <q-avatar
              size="24"
            >
              <img :src="team.avatar" alt="Avatar"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''" >
              {{ team.title }}
              <div class="text-grey-6 text-grey-7 text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" >{{ team.members }} Members</div>
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <q-chip dense square :color="team.ChipColor + '-1'" :text-color="team.ChipColor">
              {{ team.chipText }}
                </q-chip>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
    <q-card-actions align="center" class="q-px-sm q-pt-none q-pb-md">
      <q-btn flat size="16px" color="primary" class="q-mb-xs" no-caps padding="xs lg">View All Teams</q-btn>
    </q-card-actions>
  </q-card>
</template>

<script>
import {ref} from "vue";

export default {
  name: "UserTeams",
  data() {
    return {
      UserTeams: ref([{
          "members": 72,
          "ChipColor": "red",
          "chipText": "Developer",
          "title": "React Developers",
          "avatar": new URL("/src/assets/icons/project-icons/react.png", import.meta.url).href
        }, {
          "members": 122,
          "chipText": "Support",
          "ChipColor": "deep-purple",
          "title": "Support Team",
          "avatar": new URL("/src/assets/icons/project-icons/support.png", import.meta.url).href
        }, {
          "members": 7,
          "ChipColor": "cyan",
          "chipText": "Designer",
          "title": "UI Designer",
          "avatar": new URL("/src/assets/icons/project-icons/figma.png", import.meta.url).href
        }, {
          "members": 289,
          "ChipColor": "red",
          "chipText": "Developer",
          "title": "Vue.js Developers",
          "avatar": new URL("/src/assets/icons/project-icons/vue.png", import.meta.url).href
        }, {
          "members": 24,
          "chipText": "Marketing",
          "ChipColor": "secondary",
          "title": "Digital Marketing",
          "avatar": new URL("/src/assets/icons/project-icons/twitter.png", import.meta.url).href
        }]
      )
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
