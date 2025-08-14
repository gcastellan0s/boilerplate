<template>
  <div class="row q-col-gutter-lg">
    <div v-for="project in userProjects" class="col-md-4 col-lg-4 col-xs-12 col-sm-12">
      <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
        <q-card-section>
          <div class="row items-center no-wrap">
            <div class="col">
              <q-item class="q-px-xs"
              >
                <q-item-section side>
                  <q-avatar
                    size="36px" class="q-mr-sm"
                  >
                    <img :src="project.avatar" alt="Avatar"/>
                  </q-avatar>
                </q-item-section>

                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" style="font-size: 1.125rem"
                                class="text-weight-medium">
                    {{ project.title }}
                  </q-item-label>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    <span class="text-weight-medium">Client:</span> {{ project.client }}
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>

            <div class="col-auto">
              <q-btn color="grey-7" round flat icon="more_vert">
                <q-menu auto-close>
                  <q-list>
                    <q-item clickable>
                      <q-item-section>Rename Project</q-item-section>
                    </q-item>
                    <q-item clickable>
                      <q-item-section>View Details</q-item-section>
                    </q-item>
                    <q-item clickable>
                      <q-item-section>Add to favourites</q-item-section>
                    </q-item>
                    <q-separator/>
                    <q-item clickable class="text-red">
                      <q-item-section>Leave Project</q-item-section>
                    </q-item>
                  </q-list>
                </q-menu>
              </q-btn>
            </div>
          </div>
        </q-card-section>
        <q-card-section class="q-pt-none">
          <div class="row">
            <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pr-md">
              <q-item :class="$q.dark.isActive ? 'dark_bg' : 'bg-grey-3'" class="q-pa-sm rounded-borders">
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    <span class="text-weight-medium">{{ project.budgetSpent }}</span> / {{ project.budget }}
                    <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="q-pt-sm">
                      Total Budget
                    </div>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pr-md">
              <q-item class="q-pa-sm">
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    <span class="text-weight-medium">Start Date:</span> {{ project.startDate }}
                  </q-item-label>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    <span class="text-weight-medium">Deadline:</span> {{ project.deadline }}
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card-section>
        <q-card-section class="q-pt-none q-pb-none">
          <p :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ project.description }}</p>
        </q-card-section>
        <q-separator/>
        <q-card-section class="q-pt-md q-pb-md">
          <div class="row">
            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pb-md q-pt-xs">
              <span class="text-weight-medium">All Hours: <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">{{project.hours}}</span></span>
            </div>
            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pb-md">
              <span class="text-weight-medium float-right">
                <q-chip size="14px" dense square :color="project.chipColor + '-1'" :text-color="project.chipColor">
                {{ project.daysLeft }} Days Left
              </q-chip>
              </span>
            </div>
            <div class="col-12">
              <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                    class="text-caption inline-block q-mt-sm">Task: {{ project.tasks }}</span>
              <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                    class="float-right text-right text-caption q-mt-sm">
                    {{ Math.round((project.completedTask / project.totalTask) * 100) }}% Completed
              </span>
              <q-linear-progress rounded size="10px"
                                 :value="Math.round((project.completedTask / project.totalTask) * 100)/100" class="inline-block text-primary"
              />
            </div>
          </div>
          <div class="row">
            <div class="col-2 q-pb-lg q-mt-sm">
              <q-avatar
                v-for="avatar, index in project.avatarGroup"
                :key="avatar.name"
                size="28px"
                class="overlapping"
                :style="`left: ${(index+1) * 15}px`"
              >
                <img :src="avatar.avatar" alt="Avatar"/>
              </q-avatar>
            </div>
            <div class="col text-caption q-mt-md q-ml-md text-left" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ project.members }}</div>

            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="col-auto q-pt-sm q-mt-xs">
              <Icon style="font-size: 22px" class="q-mr-xs" icon="tabler:message-dots" alt="Comments"/><span style="vertical-align: super">{{project.comments}}</span>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script>
import {ref} from "vue";

export default {
  name: "UserProjects",
  data() {
    return {
      userProjects: ref([{
          "daysLeft": 28,
          "comments": 15,
          "totalTask": 344,
          "hours": "380/244",
          "tasks": "290/344",
          "budget": "$18.2k",
          "completedTask": 328,
          "deadline": "28/2/22",
          "chipColor": "green",
          "startDate": "14/2/21",
          "budgetSpent": "$24.8k",
          "members": "280 members",
          "title": "Social Banners",
          "client": "Christian Jimenez",
          "avatar": new URL("../../../assets/icons/project-icons/social.png", import.meta.url).href,
          "description": "We are Consulting, Software Development and Web Development Services.",
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-1.png", import.meta.url).href,
            "name": "Vinnie Mostowy"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-2.png", import.meta.url).href,
            "name": "Allen Rieske"
          }, {"avatar": new URL("../../../assets/avatars/avatar-3.png", import.meta.url).href, "name": "Julee Rossignol"}]
        }, {
          "daysLeft": 15,
          "comments": 236,
          "totalTask": 90,
          "tasks": "12/90",
          "hours": "98/135",
          "budget": "$1.8k",
          "completedTask": 38,
          "deadline": "21/6/22",
          "budgetSpent": "$2.4k",
          "chipColor": "orange",
          "startDate": "18/8/21",
          "members": "1.1k members",
          "title": "Admin Template",
          "client": "Jeffrey Phillips",
          "avatar": new URL("../../../assets/icons/project-icons/react.png", import.meta.url).href,
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-4.png", import.meta.url).href,
            "name": "Kaith D'souza"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-5.png", import.meta.url).href,
            "name": "John Doe"
          }, {"avatar": new URL("../../../assets/avatars/avatar-6.png", import.meta.url).href, "name": "Alan Walker"}],
          "description": "Time is our most valuable asset, that's why we want to help you save it by creating…"
        }, {
          "daysLeft": 45,
          "comments": 98,
          "budget": "$420",
          "totalTask": 140,
          "tasks": "22/140",
          "hours": "880/421",
          "completedTask": 95,
          "chipColor": "red",
          "budgetSpent": "$980",
          "deadline": "8/10/21",
          "title": "App Design",
          "startDate": "24/7/21",
          "members": "458 members",
          "client": "Ricky McDonald",
          "avatar": new URL("../../../assets/icons/project-icons/vue.png", import.meta.url).href,
          "description": "App design combines the user interface (UI) and user experience (UX).",
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-7.png", import.meta.url).href,
            "name": "Jimmy Ressula"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-8.png", import.meta.url).href,
            "name": "Kristi Lawker"
          }, {"avatar": new URL("../../../assets/avatars/avatar-1.png", import.meta.url).href, "name": "Danny Paul"}]
        }, {
          "comments": 120,
          "daysLeft": 126,
          "totalTask": 420,
          "budget": "2.43k",
          "tasks": "237/420",
          "hours": "1.2k/820",
          "completedTask": 302,
          "deadline": "12/9/22",
          "budgetSpent": "$8.5k",
          "chipColor": "orange",
          "startDate": "10/2/19",
          "members": "137 members",
          "client": "Hulda Wright",
          "title": "Create Website",
          "avatar": new URL("../../../assets/icons/project-icons/html5.png", import.meta.url).href,
          "description": "Your domain name should reflect your products or services so that your...",
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-2.png", import.meta.url).href,
            "name": "Andrew Tye"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-3.png", import.meta.url).href,
            "name": "Rishi Swaat"
          }, {"avatar": new URL("../../../assets/avatars/avatar-4.png", import.meta.url).href, "name": "Rossie Kim"}]
        }, {
          "daysLeft": 5,
          "comments": 20,
          "totalTask": 285,
          "tasks": "29/285",
          "budget": "28.4k",
          "hours": "142/420",
          "chipColor": "red",
          "completedTask": 100,
          "deadline": "25/12/21",
          "startDate": "12/12/20",
          "members": "82 members",
          "budgetSpent": "$52.7k",
          "client": "Jerry Greene",
          "title": "Figma Dashboard",
          "avatar": new URL("../../../assets/icons/project-icons/figma.png", import.meta.url).href,
          "description": "Use this template to organize your design project. Some of the key features are…",
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-5.png", import.meta.url).href,
            "name": "Kim Merchent"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-6.png", import.meta.url).href,
            "name": "Sam D'souza"
          }, {"avatar": new URL("../../../assets/avatars/avatar-7.png", import.meta.url).href, "name": "Nurvi Karlos"}]
        }, {
          "daysLeft": 4,
          "comments": 16,
          "budget": "$655",
          "totalTask": 290,
          "tasks": "29/290",
          "hours": "580/445",
          "completedTask": 290,
          "budgetSpent": "$1.3k",
          "chipColor": "green",
          "deadline": "02/11/21",
          "startDate": "17/8/21",
          "title": "Logo Design",
          "members": "16 members",
          "client": "Olive Strickland",
          "avatar": new URL("../../../assets/icons/project-icons/xd.png", import.meta.url).href,
          "description": "Premium logo designs created by top logo designers. Create the branding of business.",
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-8.png", import.meta.url).href,
            "name": "Kim Karlos"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-1.png", import.meta.url).href,
            "name": "Katy Turner"
          }, {"avatar": new URL("../../../assets/avatars/avatar-2.png", import.meta.url).href, "name": "Peter Adward"}]
        }]
      )
    }
  }
}
</script>

<style scoped>
.overlapping {
  border: 2px solid white;
  position: absolute;
}

.dark_bg {
  background-color: #3b4056
}
</style>
