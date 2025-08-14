<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-weight-medium title">Connection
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
          v-for="conn in UserConnections"
          :key="conn.title"
        >
          <q-item-section side>
            <q-avatar
              size="24"
            >
              <img :src="conn.avatar" alt="Avatar"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" >
              {{ conn.name }}
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" >{{ conn.connections }} Connections</div>
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <q-avatar v-if="conn.isFriend" size="md" class="q-mr-sm" text-color="white" square
                              style="border-radius: 4px"
                              color="primary"
                    >
                <Icon icon="tabler:user-check" alt="Avatar"/>
              </q-avatar>
            <q-avatar v-if="!conn.isFriend" size="md" class="q-mr-sm" text-color="primary" square
                              style="border-radius: 4px"
                              color="deep-purple-1"
                    >
                <Icon icon="tabler:user-x" alt="Avatar"/>
              </q-avatar>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
    <q-card-actions align="center" class="q-px-sm q-pt-none q-pb-md">
        <q-btn flat size="16px" color="primary" class="q-mb-xs" no-caps padding="xs lg">View All Connections</q-btn>
    </q-card-actions>
  </q-card>
</template>

<script>
import {ref} from "vue";
export default {
  name: "UserConnection",
  data() {
    return {
      UserConnections: ref([{
          "isFriend": false,
          "connections": "45",
          "name": "Cecilia Payne",
          "avatar": new URL("../../../assets/avatars/avatar-2.png", import.meta.url).href
        }, {
          "isFriend": true,
          "connections": "1.32k",
          "name": "Curtis Fletcher",
          "avatar": new URL("../../../assets/avatars/avatar-3.png", import.meta.url).href
        }, {
          "isFriend": true,
          "connections": "125",
          "name": "Alice Stone",
          "avatar": new URL("../../../assets/avatars/avatar-4.png", import.meta.url).href
        }, {
          "isFriend": false,
          "connections": "456",
          "name": "Darrell Barnes",
          "avatar": new URL("../../../assets/avatars/avatar-5.png", import.meta.url).href
        }, {
          "isFriend": false,
          "connections": "1.2k",
          "name": "Eugenia Moore",
          "avatar": new URL("../../../assets/avatars/avatar-8.png", import.meta.url).href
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
