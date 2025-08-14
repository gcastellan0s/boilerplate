<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-md">
      <div class="col-12">
        <q-card class="card_style no-shadow" bordered>
          <q-card-section class="q-pa-none">
            <img alt="" :src="profileHeaderImage" style="width: 100%;height: 240px"/>
          </q-card-section>
          <q-card-section class="q-py-none inline-block" style="margin-top: -29px !important;">
            <q-item class="q-pt-none">
              <q-item-section side :class="$q.dark.isActive ? 'dark_bg' : 'bg-white'" class="q-pa-sm rounded-borders">
                <q-avatar size="100px" rounded class="q-pl-none q-ml-none">
                  <img alt="" :src="profileImage"/>
                </q-avatar>
              </q-item-section>
              <q-item-section class="q-mt-xl q-pl-md">
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                  Belle Ferguson
                </q-item-label>
                <q-item-label class="q-pt-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <q-item style="min-height: 20px" class="q-pa-none col-2">
                    <q-item-section side top class="q-pr-xs">
                      <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:color-swatch"/>
                    </q-item-section>
                    <q-item-section side top>
                      <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="text-subtitle2">
                        UX Designer
                      </span>
                    </q-item-section>
                    <q-item-section side top class="q-pr-xs">
                      <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:map-pin"/>
                    </q-item-section>
                    <q-item-section side top>
                      <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="text-subtitle2">
                        Vatican City
                      </span>
                    </q-item-section>
                    <q-item-section side top class="q-pr-xs">
                      <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:calendar-due"/>
                    </q-item-section>
                    <q-item-section side top>
                      <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="text-subtitle2">
                        April 2021
                      </span>
                    </q-item-section>
                  </q-item>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-card-section>
          <q-card-section class="inline-block q-pb-none float-right absolute-bottom">
            <q-btn label="Connected" color="primary" class="float-right q-mb-md inline-block card_style" no-caps
                             padding="sm lg"></q-btn>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-md-6 col-lg-6 col-sm-12 col-xs-12">
        <q-btn-toggle
          v-model="secondModel"
          spread
          class="my-custom-toggle"
          no-caps
          unelevated
          toggle-color="primary"
          color="transparent"
          :text-color="$q.dark.isActive ? 'dark_text' : 'grey-7'"
          :class="$q.dark.isActive ? 'dark_text' : ''"
          :options="[
          {value: 'profile', slot: 'profile'},
          {value: 'team', slot: 'team'},
          {value: 'projects', slot: 'projects'},
          {value: 'connections', slot: 'connections'}
        ]"
        >
          <template v-slot:profile>
            <div class="row no-wrap">
              <Icon style="font-size: 20px" class="q-mr-sm" icon="tabler-user-check"/>
              Profile
            </div>
          </template>
          <template v-slot:team>
            <div class="row no-wrap">
              <Icon style="font-size: 20px" class="q-mr-sm" icon="tabler-users"/>
              Team
            </div>
          </template>
          <template v-slot:projects>
            <div class="row no-wrap">
              <Icon style="font-size: 20px" class="q-mr-sm" icon="tabler-layout-grid"/>
              Projects
            </div>
          </template>
          <template v-slot:connections>
            <div class="row no-wrap">
              <Icon style="font-size: 20px" class="q-mr-sm" icon="tabler-link"/>
              Connections
            </div>
          </template>
        </q-btn-toggle>
      </div>
    </div>
    <div class="row q-col-gutter-lg">
      <div class="col-md-4 col-lg-4 col-sm-12 col-xs-12">
        <div class="col-12 q-mt-md" v-if="secondModel === 'profile'">
          <UserAbout/>
        </div>
      </div>
      <div class="col-md-8 col-lg-8 col-sm-12 col-xs-12">
        <div class="col-12 q-mt-md" v-if="secondModel === 'profile'">
          <UserActivityTimeline/>
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'profile'">
          <div class="row q-col-gutter-lg">
            <div class="col-md-6 col-lg-6 col-sm-12 col-xs-12" v-if="secondModel === 'profile'">
              <UserConnection/>
            </div>
            <div class="col-md-6 col-lg-6 col-sm-12 col-xs-12" v-if="secondModel === 'profile'">
              <UserTeams/>
            </div>
            <div class="col-md-12 col-lg-12 col-sm-12 col-xs-12" v-if="secondModel === 'profile'">
              <UserProjectList/>
            </div>
          </div>
        </div>
      </div>
      <div v-if="secondModel === 'team'" class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
        <UserTeamTab/>
      </div>
      <div v-if="secondModel === 'projects'" class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
        <UserProjects/>
      </div>
      <div v-if="secondModel === 'connections'" class="col-md-12 col-lg-12 col-sm-12 col-xs-12">
        <UserConnectionsTab/>
      </div>
    </div>
  </q-page>
</template>

<script>
import {ref, defineComponent} from 'vue'
import UserAbout from "components/cards/UserProfile/UserAbout.vue";
import UserActivityTimeline from "components/cards/User/UserActivityTimeline.vue";
import UserConnection from "components/cards/UserProfile/UserConnection.vue";
import UserTeams from "components/cards/UserProfile/UserTeams.vue";
import UserProjectList from "components/cards/UserProfile/UserProjectList.vue";
import UserTeamTab from "components/cards/UserProfile/UserTeamTab.vue";
import UserProjects from "components/cards/UserProfile/UserProjects.vue";
import UserConnectionsTab from "components/cards/UserProfile/UserConnectionsTab.vue";

export default defineComponent({
  name: 'UserProfile',
  components: {
    UserAbout,
    UserActivityTimeline,
    UserConnection,
    UserTeams,
    UserProjectList,
    UserTeamTab,
    UserProjects,
    UserConnectionsTab
  },
  data() {
    return {
      secondModel: ref('profile'),
      profileImage: new URL("../assets/avatars/avatar-15.png", import.meta.url).href,
      profileHeaderImage: new URL("../assets/pages/user-profile-header-bg.png", import.meta.url).href,
    }
  }
})
</script>

<style scoped>
.dark_bg {
  background-color: #2b2c3f
}
</style>
