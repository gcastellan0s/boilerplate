<template>
  <div class="row q-col-gutter-lg">
    <div v-for="connection in userConnections" class="col-md-4 col-lg-4 col-xs-12 col-sm-12">
      <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
        <q-card-section class="q-pa-none">
          <q-card-section class="q-mt-xl q-pt-xs text-center">
            <q-avatar rounded style="border-radius: 50px" size="95px">
              <img :src="connection.avatar" alt="Avatar">
            </q-avatar>
          </q-card-section>
          <q-card-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-h6 q-py-none text-center">
            {{ connection.name }}
          </q-card-section>
          <q-card-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="q-pt-none q-pb-xs text-center">
            {{ connection.designation }}
          </q-card-section>
          <q-card-section class="q-pt-none text-center">
            <q-chip v-for="chip in connection.chips" dense square :color="chip.color + '-1'"
                    class="text-weight-medium q-pt-none" :text-color="chip.color">
              Admin
            </q-chip>
          </q-card-section>
        </q-card-section>
        <q-card-section class="text-subtitle1 color q-pt-none">
          <div class="row" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
              <q-item
              >
                <q-item-section class="text-left">
                  <q-item-label class="text-subtitle1 text-weight-medium text-center" :class="$q.dark.isActive ? 'dark_text' : ''">
                    {{ connection.projects }}
                  </q-item-label>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'"
                                class="text-subtitle2 text-weight-regular text-center">
                    Projects
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
              <q-item
              >
                <q-item-section class="text-left">
                  <q-item-label class="text-subtitle1 text-weight-medium text-center" :class="$q.dark.isActive ? 'dark_text' : ''">
                    {{ connection.tasks }}
                  </q-item-label>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'"
                                class="text-subtitle2 text-weight-regular text-center">
                    Tasks
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
              <q-item
              >
                <q-item-section class="text-left">
                  <q-item-label class="text-subtitle1 text-weight-medium text-center" :class="$q.dark.isActive ? 'dark_text' : ''">
                    {{ connection.connections }}
                  </q-item-label>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'"
                                class="text-subtitle2 text-weight-regular text-center">
                    Connections
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card-section>
        <q-card-actions class="q-pb-lg q-pt-none" align="center">
          <q-btn padding="8px 14px" v-if="connection.isConnected" no-caps class="gt-xs q-mr-sm" color="primary">
            <Icon style="font-size: 16px" icon="tabler:user-check" class="q-mr-sm"/>
            Connected
          </q-btn>
          <q-btn padding="8px 14px" flat v-if="!connection.isConnected" no-caps class="gt-xs q-mr-sm text-primary bg-deep-purple-1">
            <Icon style="font-size: 16px" icon="tabler:user-plus" class="q-mr-sm"/>
            Connect
          </q-btn>
          <q-btn padding="8px" no-caps flat :class="$q.dark.isActive ? 'dark_text dark_bg' : 'bg-grey-4 text-grey-7'">
            <Icon icon="tabler:mail" style="font-size: 20px"/>
          </q-btn>
        </q-card-actions>
      </q-card>
    </div>
  </div>
</template>

<script>
import {ref} from "vue";

export default {
  name: "UserConnectionsTab",
  data() {
    return {
      userConnections: ref([{
          "tasks": "834",
          "projects": "18",
          "isConnected": true,
          "connections": "129",
          "name": "Mark Gilbert",
          "designation": "UI Designer",
          "avatar": new URL("../../../assets/avatars/avatar-1.png", import.meta.url).href,
          "chips": [{"title": "Figma", "color": "grey"}, {"title": "Sketch", "color": "orange"}]
        }, {
          "tasks": "2.31k",
          "projects": "112",
          "isConnected": false,
          "connections": "1.28k",
          "name": "Eugenia Parsons",
          "designation": "Developer",
          "avatar": new URL("../../../assets/avatars/avatar-2.png", import.meta.url).href,
          "chips": [{"color": "red", "title": "Angular"}, {"color": "cyan", "title": "React"}]
        }, {
          "tasks": "1.25k",
          "projects": "32",
          "isConnected": false,
          "connections": "890",
          "name": "Francis Byrd",
          "designation": "Developer",
          "avatar": new URL("../../../assets/avatars/avatar-3.png", import.meta.url).href,
          "chips": [{"title": "HTML", "color": "deep-purple"}, {"color": "cyan", "title": "React"}]
        }, {
          "tasks": "12.4k",
          "projects": "86",
          "isConnected": false,
          "connections": "890",
          "name": "Leon Lucas",
          "designation": "UI/UX Designer",
          "avatar": new URL("../../../assets/avatars/avatar-4.png", import.meta.url).href,
          "chips": [{"title": "Figma", "color": "grey"}, {
            "title": "Sketch",
            "color": "orange"
          }, {"color": "deep-purple", "title": "Photoshop"}]
        }, {
          "tasks": "23.8k",
          "projects": "244",
          "isConnected": true,
          "connections": "2.14k",
          "name": "Jayden Rogers",
          "designation": "Full Stack Developer",
          "avatar": new URL("../../../assets/avatars/avatar-5.png", import.meta.url).href,
          "chips": [{"color": "cyan", "title": "React"}, {"title": "HTML", "color": "orange"}, {
            "color": "greey",
            "title": "Node.js"
          }]
        }, {
          "tasks": "1.28k",
          "projects": "32",
          "isConnected": false,
          "designation": "SEO",
          "connections": "1.27k",
          "name": "Jeanette Powell",
          "avatar": new URL("../../../assets/avatars/avatar-6.png", import.meta.url).href,
          "chips": [{"title": "Analysis", "color": "grey"}, {"color": "greey", "title": "Writing"}]
        }]
      )
    }
  }
}
</script>

<style scoped>
.dark_bg {
  background-color: #3b4056
}
</style>
