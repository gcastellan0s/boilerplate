<template>
  <div class="row q-col-gutter-lg">
    <div v-for="team in userTeams" class="col-md-4 col-lg-4 col-xs-12 col-sm-12">
      <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
        <q-card-section>
          <div class="row items-center no-wrap">
            <div class="col">
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" style="font-size: 1.125rem"
                   class="text-weight-medium">
                <q-avatar
                  size="36px" class="q-mr-sm"
                >
                  <img :src="team.avatar" alt="Avatar"/>
                </q-avatar>
                {{ team.title }}
              </div>
            </div>

            <div class="col-auto">
              <q-btn round flat>
                <Icon icon="tabler:star" style="color:grey;font-size: 18px"></Icon>
              </q-btn>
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
          <p :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" >{{ team.description }}</p>
        </q-card-section>
        <q-card-section class="q-pt-none q-pb-lg">
          <div class="row">
            <div class="col q-pb-md">
              <q-avatar
                v-for="avatar, index in team.avatarGroup"
                :key="avatar.name"
                size="28px"
                class="overlapping"
                :style="`left: ${(index+1) * 15}px`"
              >
                <img :src="avatar.avatar" alt="Avatar"/>
              </q-avatar>
            </div>

            <div class="col-auto q-pt-xs">
              <q-chip v-for="chip in team.chips" dense square :color="chip.color + '-1'" :text-color="chip.color">
                {{ chip.title }}
              </q-chip>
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
  name: "UserTeamTab",
  data() {
    return {
      userTeams: ref([{
          "extraMembers": 25,
          "title": "React Developers",
          "avatar": new URL("../../../assets/icons/project-icons/react.png", import.meta.url).href,
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-1.png", import.meta.url).href,
            "name": "Vinnie Mostowy"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-2.png", import.meta.url).href,
            "name": "Allen Rieske"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-3.png", import.meta.url).href,
            "name": "Julee Rossignol"
          }, {"avatar": new URL("../../../assets/avatars/avatar-4.png", import.meta.url).href, "name": "George Burrill"}],
          "description": "We don’t make assumptions about the rest of your technology stack, so you can develop new features in React.",
          "chips": [{"title": "React", "color": "deep-purple"}, {"title": "MUI", "color": "cyan"}]
        }, {
          "extraMembers": 15,
          "title": "Vue.js Dev Team",
          "avatar": new URL("../../../assets/icons/project-icons/vue.png", import.meta.url).href,
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-5.png", import.meta.url).href,
            "name": "Kaith D'souza"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-6.png", import.meta.url).href,
            "name": "John Doe"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-7.png", import.meta.url).href,
            "name": "Alan Walker"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-8.png", import.meta.url).href,
            "name": "Calvin Middleton"
          }],
          "description": "The development of Vue and its ecosystem is guided by an international team, some of whom have chosen to be featured below.",
          "chips": [{"title": "Vuejs", "color": "green"}, {"color": "red", "title": "Developer"}]
        }, {
          "extraMembers": 55,
          "title": "Creative Designers",
          "avatar": new URL("../../../assets/icons/project-icons/xd.png", import.meta.url).href,
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-1.png", import.meta.url).href,
            "name": "Jimmy Ressula"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-2.png", import.meta.url).href,
            "name": "Kristi Lawker"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-3.png", import.meta.url).href,
            "name": "Danny Paul"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-4.png", import.meta.url).href,
            "name": "Alicia Littleton"
          }],
          "description": "A design or product team is more than just the people on it. A team includes the people, the roles they play.",
          "chips": [{"title": "Sketch", "color": "orange"}, {"title": "XD", "color": "red"}]
        }, {
          "extraMembers": 35,
          "title": "Support Team",
          "avatar": new URL("../../../assets/icons/project-icons/support.png", import.meta.url).href,
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-5.png", import.meta.url).href,
            "name": "Andrew Tye"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-6.png", import.meta.url).href,
            "name": "Rishi Swaat"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-7.png", import.meta.url).href,
            "name": "Rossie Kim"
          }, {"avatar": new URL("../../../assets/avatars/avatar-8.png", import.meta.url).href, "name": "Mary Hunter"}],
          "description": "Support your team. Your customer support team is fielding the good, the bad, and the ugly day in and day out.",
          "chips": [{"color": "cyan", "title": "Zendesk"}]
        }, {
          "extraMembers": 19,
          "title": "Digital Marketing",
          "avatar": new URL("../../../assets/icons/project-icons/social.png", import.meta.url).href,
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-1.png", import.meta.url).href,
            "name": "Kim Merchent"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-2.png", import.meta.url).href,
            "name": "Sam D'souza"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-3.png", import.meta.url).href,
            "name": "Nurvi Karlos"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-4.png", import.meta.url).href,
            "name": "Margorie Whitmire"
          }],
          "description": "Digital marketing refers to advertising delivered through digital channels such as search engines, websites…",
          "chips": [{"color": "deep-purple", "title": "Twitter"}, {"title": "Email", "color": "green"}]
        }, {
          "title": "Event",
          "extraMembers": 55,
          "avatar": new URL("../../../assets/icons/project-icons/event.png", import.meta.url).href,
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-5.png", import.meta.url).href,
            "name": "Vinnie Mostowy"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-6.png", import.meta.url).href,
            "name": "Allen Rieske"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-7.png", import.meta.url).href,
            "name": "Julee Rossignol"
          }, {"avatar": new URL("../../../assets/avatars/avatar-8.png", import.meta.url).href, "name": "Daniel Long"}],
          "description": "Event is defined as a particular contest which is part of a program of contests. An example of an event is the long…",
          "chips": [{"title": "Hubilo", "color": "green"}]
        }, {
          "extraMembers": 45,
          "title": "Figma Resources",
          "avatar": new URL("../../../assets/icons/project-icons/figma.png", import.meta.url).href,
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-1.png", import.meta.url).href,
            "name": "Andrew Mostowy"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-2.png", import.meta.url).href,
            "name": "Micky Ressula"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-3.png", import.meta.url).href,
            "name": "Michel Pal"
          }, {"avatar": new URL("../../../assets/avatars/avatar-4.png", import.meta.url).href, "name": "Herman Lockard"}],
          "description": "Explore, install, use, and remix thousands of plugins and files published to the Figma Community by designers and developers.",
          "chips": [{"title": "UI/UX", "color": "green"}, {"title": "Figma", "color": "secondary"}]
        }, {
          "extraMembers": 50,
          "title": "Only Beginners",
          "avatar": new URL("../../../assets/icons/project-icons/html5.png", import.meta.url).href,
          "avatarGroup": [{
            "avatar": new URL("../../../assets/avatars/avatar-5.png", import.meta.url).href,
            "name": "Kim Karlos"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-6.png", import.meta.url).href,
            "name": "Katy Turner"
          }, {
            "avatar": new URL("../../../assets/avatars/avatar-7.png", import.meta.url).href,
            "name": "Peter Adward"
          }, {"avatar": new URL("../../../assets/avatars/avatar-8.png", import.meta.url).href, "name": "Leona Miller"}],
          "description": "Learn the basics of how websites work, front-end vs back-end, and using a code editor. Learn basic HTML, CSS, and…",
          "chips": [{"title": "CSS", "color": "cyan"}, {"title": "HTML", "color": "orange"}]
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
</style>
