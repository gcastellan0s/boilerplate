<template>
  <q-page class="q-pa-lg q-mt-md">
    <q-resize-observer @resize="onResize"/>

    <div class="row q-col-gutter-md" v-if="!$q.screen.lt.sm">
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <q-card class=" no-shadow" bordered :class="$q.dark.isActive?'bg-secondary':''" style="border-radius: 15px">
          <q-card-section class="text-h6  text-weight-bold" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            <q-item dense class="q-pa-none">
              <q-item-section side>
                <q-avatar>
                  <img alt="" src="../assets/avatars/avatar-1.png">
                </q-avatar>
              </q-item-section>
              <q-item-section>
                <q-input outlined dense rounded v-model="search" placeholder="Search...">
                  <template v-slot:prepend>
                    <q-icon name="search"/>
                  </template>
                </q-input>
              </q-item-section>
            </q-item>
          </q-card-section>
          <q-separator></q-separator>
          <div class="q-pa-none full-height" :style="{'height':size['height']-195+'px !important'}">
            <q-list class="">
              <q-scroll-area :style="{'height':size['height']-200+'px !important'}">
                <div v-for="(contact, index) in data" :key="index" @click="selected_contact=contact">
                  <message-item
                    :avatar="contact.avatar" :name="contact.fullName" :about="contact.about"
                    :active="selected_contact.fullName==contact.fullName"></message-item>
                </div>
              </q-scroll-area>
            </q-list>
          </div>
        </q-card>
      </div>
      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
        <q-card class=" no-shadow" bordered style="border-radius: 15px;"
                :style="{'height':size['height']-122+'px !important'}">
          <q-card-section class="q-pa-none">
            <q-toolbar class="dark_text items-center">
              <q-btn round flat class="q-pa-sm">
               <q-avatar size="46px" v-if="selected_contact.avatar && selected_contact.avatar!=''">
                  <img alt="" :src="selected_contact.avatar">
                </q-avatar>
                <q-avatar size="46px" v-else color="grey-2" text-color="deep-orange-4">
                  <span v-if="selected_contact.hasOwnProperty('fullName')">{{ selected_contact.fullName.substring(0,2) }}</span>
                </q-avatar>
              </q-btn>

              <q-item class="q-subtitle-1 q-pl-md">
                <q-item-section>
                  <q-item-label lines="1" class="text-weight-bold text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ selected_contact.fullName }}</q-item-label>
                  <q-item-label caption lines="2" :class="$q.dark.isActive ? 'dark_text' : ''">
                    <span class="">{{ selected_contact.role }}</span>
                  </q-item-label>
                </q-item-section>
              </q-item>

              <q-space/>

              <q-btn round flat icon="videocam" color="grey-8"/>
              <q-btn round flat icon="settings" color="grey-8" class="q-ml-sm"/>
            </q-toolbar>
            <q-separator></q-separator>
            <q-scroll-area :style="{'height':size['height']-270+'px !important'}">
              <div v-for="chat in detail_list" class="q-px-md q-pt-sm">
                <q-chat-message v-if="chat.img"
                                :avatar="chat.sent?selected_contact.avatar:'https://cdn.quasar.dev/img/avatar5.jpg'"
                                :sent="chat.sent"
                                stamp="7 minutes ago" class="shadow"
                                :bg-color="chat.sent?'primary':($q.dark.isActive ?'dark':'white')"
                                :text-color="chat.sent?'white':($q.dark.isActive ?'white':'gray-8')"
                >
                  <q-img alt=""
                    :src="chat.src"
                    style="height: 140px; min-width: 250px;border-radius: 8px" class="q-pa-sm"
                  />
                </q-chat-message>
                <q-chat-message v-else
                                :avatar="chat.sent?selected_contact.avatar:'https://cdn.quasar.dev/img/avatar5.jpg'"
                                :text="chat.msg" :sent="chat.sent"
                                stamp="7 minutes ago" class="shadow"
                                :bg-color="chat.sent?'primary':($q.dark.isActive ?'dark':'white')"
                                :text-color="chat.sent?'white':($q.dark.isActive ?'white':'gray-8')"
                >
                </q-chat-message>
              </div>
            </q-scroll-area>
          </q-card-section>
          <q-card-section class="absolute absolute-bottom">
            <q-input rounded outlined v-model="message" class="msg-input" label="Type your message">
              <template v-slot:append>
                <q-btn icon="send" text-color="white" class="full-height msg-background full-width" flat/>
              </template>
            </q-input>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <div v-else>
      <div v-if="Object.keys(selected_contact).length==0">
        <div class="q-pa-none full-height" :style="{'height':size['height']-200+'px !important'}">
          <q-list class="bg-white">

            <q-item-label class="text-center q-pa-sm">
              <q-input dense rounded outlined v-model="search">
                <template v-slot:append>
                  <q-icon name="search"/>
                </template>
              </q-input>
            </q-item-label>
            <q-item-label header class="text-center">{{ contacts_list.length }} CONTACTS</q-item-label>

            <div v-for="(contact, index) in data" :key="index" @click="selected_contact=contact">
                  <message-item
                    :avatar="contact.avatar" :name="contact.fullName" :about="contact.about"
                    :active="selected_contact.fullName==contact.fullName"></message-item>
                </div>

          </q-list>
        </div>
      </div>
      <transition v-else
                  appear
                  enter-active-class="animated bounceInRight"
      >
        <q-card class=" no-shadow" bordered style="border-radius: 15px;"
                :style="{'height':size['height']-160+'px !important'}" v-if="selected_contact">
          <q-card-section>
            <q-toolbar class="dark_text items-center">
              <q-btn round flat class="q-pa-sm">
                <q-avatar size="46px" v-if="selected_contact.avatar && selected_contact.avatar!=''">
                  <img alt="" :src="selected_contact.avatar">
                </q-avatar>
                <q-avatar size="46px" v-else color="grey-2" text-color="deep-orange-4">
                  <span v-if="selected_contact.hasOwnProperty('fullName')">{{ selected_contact.fullName.substring(0,2) }}</span>
                </q-avatar>
              </q-btn>

              <q-item class="q-subtitle-1 q-pl-md">
                <q-item-section>
                  <q-item-label lines="1" class="text-weight-bold text-h6" :class="$q.dark.isActive ? 'dark_text' : ''">{{ selected_contact.name }}</q-item-label>
                  <q-item-label caption lines="2">
                    <span class="dark_text" :class="$q.dark.isActive ? 'dark_text' : ''">last seen today at 1:53am</span>
                  </q-item-label>
                </q-item-section>
              </q-item>

              <q-space/>

              <q-btn round flat icon="videocam" color="grey-8"/>
              <q-btn round flat icon="settings" color="grey-8" class="q-ml-sm"/>
            </q-toolbar>
            <q-separator></q-separator>
            <q-scroll-area :style="{'height':size['height']-300+'px !important'}">

              <div v-for="chat in detail_list">
                <q-chat-message v-if="chat.img"
                                :avatar="chat.sent?selected_contact.avatar:'https://cdn.quasar.dev/img/avatar5.jpg'"
                                :sent="chat.sent"
                                stamp="7 minutes ago" class="shadow"
                                :bg-color="chat.sent?'accent':($q.dark.isActive ?'dark':'white')"
                                :text-color="chat.sent?'white':($q.dark.isActive ?'dark':'grey-8')"
                >
                  <q-img
                    alt=""
                    :src="chat.src"
                    style="height: 140px; min-width: 250px;border-radius: 8px" class="q-pa-sm"
                  />
                </q-chat-message>
                <q-chat-message v-else
                                :avatar="chat.sent?selected_contact.avatar:'https://cdn.quasar.dev/img/avatar5.jpg'"
                                :text="chat.msg" :sent="chat.sent"
                                stamp="7 minutes ago" class="shadow"
                                :bg-color="chat.sent?'accent':($q.dark.isActive ?'dark':'white')"
                                :text-color="chat.sent?'white':($q.dark.isActive ?'dark':'grey-8')"
                />
              </div>

              <q-chat-message
                avatar="https://cdn.quasar.dev/img/avatar5.jpg"
                :bg-color="$q.dark.isActive ?'secondary':'white'"
              >
                <q-spinner-dots size="2rem" :color="$q.dark.isActive ?'white':''"/>
              </q-chat-message>
            </q-scroll-area>
          </q-card-section>

          <q-card-section class="absolute absolute-bottom">
            <q-input outlined v-model="message" class="msg-input" label="Type your message">
              <template v-slot:append>
                <q-btn icon="send" text-color="white" class="full-height msg-background full-width" flat/>
              </template>
            </q-input>
          </q-card-section>
        </q-card>
      </transition>
    </div>
  </q-page>
</template>


<script>
import {defineComponent, ref} from 'vue';
import {useQuasar} from "quasar";
import MessageItem from "components/cards/MessageItem.vue";

const detail_list = [
  {
    msg: ['hey, how are you?'],
    sent: true
  },
  {
    msg: ['doing fine, how r you'],
    sent: false
  },
  {
    msg: ['Have you seen Quasar?'],
    sent: true
  },
  {
    msg: ['Already building an app with it...'],
    sent: false
  },
  {
    src: 'https://placeimg.com/500/300/nature?t=1',
    sent: false,
    img: true
  },
  {
    msg: ['Have you seen Quasar?'],
    sent: true
  },
  {
    msg: ['Already building an app with it...'],
    sent: false
  },
  {
    src: 'https://placeimg.com/500/300/nature?t=1',
    sent: false,
    img: true
  }
];

const contacts_list = [
  {
    "id": 1,
    "fullName": "Emma Griffith",
    "role": "Graphic Designer",
    "about": "Cake pie jelly jelly beans. Marzipan lemon drops halvah cake. Pudding cookie lemon drops icing",
    "avatar": new URL("../assets/avatars/avatar-5.png", import.meta.url).href,
    "status": "offline",
    "chat": {
      "id": 2,
      "unseenMsgs": 0,
      "lastMessage": {
        "message": "I will purchase it for sure. 👍",
        "time": "Mon Sep 04 2023 19:05:44 GMT+0530 (India Standard Time)",
        "senderId": 1,
        "feedback": {"isSent": true, "isDelivered": true, "isSeen": true}
      }
    }
  }, {
    "id": 2,
    "fullName": "Harriet McBride",
    "role": "UI/UX Designer",
    "about": "Toffee caramels jelly-o tart gummi bears cake I love ice cream lollipop. Sweet liquorice croissant candy danish dessert icing. Cake macaroon gingerbread toffee sweet.",
    "avatar": new URL("../assets/avatars/avatar-2.png", import.meta.url).href,
    "status": "busy",
    "chat": {
      "id": 1,
      "unseenMsgs": 0,
      "lastMessage": {
        "message": "If it takes long you can mail me at my mail address.",
        "time": "Sun Sep 03 2023 19:05:44 GMT+0530 (India Standard Time)",
        "senderId": 11,
        "feedback": {"isSent": true, "isDelivered": false, "isSeen": false}
      }
    }
  },
];

const data = [
  {
    "id": 1,
    "fullName": "Emma Griffith",
    "role": "Backend Developer",
    "about": "Cake pie jelly jelly beans. Marzipan lemon drops halvah cake. Pudding cookie lemon drops icing",
    "avatar": new URL("../assets/avatars/avatar-5.png", import.meta.url).href,
    "status": "offline"
  }, {
    "id": 2,
    "fullName": "Oliver McBride",
    "role": "Graphic Designer",
    "about": "Toffee caramels jelly-o tart gummi bears cake I love ice cream lollipop. Sweet liquorice croissant candy danish dessert icing. Cake macaroon gingerbread toffee sweet.",
    "avatar": new URL("../assets/avatars/avatar-2.png", import.meta.url).href,
    "status": "busy"
  }, {
    "id": 3,
    "fullName": "Sophie Conner",
    "role": "Urban Planner",
    "about": "Soufflé soufflé caramels sweet roll. Jelly lollipop sesame snaps bear claw jelly beans sugar plum sugar plum.",
    "avatar": "",
    "status": "busy"
  }, {
    "id": 4,
    "fullName": "Ethan West",
    "role": "Machine Learning Engineer",
    "about": "Chupa chups candy canes chocolate bar marshmallow liquorice muffin. Lemon drops oat cake tart liquorice tart cookie. Jelly-o cookie tootsie roll halvah.",
    "avatar": "",
    "status": "online"
  }, {
    "id": 5,
    "fullName": "Ava Murray",
    "role": "Nutritionist",
    "about": "Cake pie jelly jelly beans. Marzipan lemon drops halvah cake. Pudding cookie lemon drops icing",
    "avatar": new URL("../assets/avatars/avatar-5.png", import.meta.url).href,
    "status": "busy"
  }, {
    "id": 6,
    "fullName": "Liam Underwood",
    "role": "Marketing Specialist",
    "about": "Toffee caramels jelly-o tart gummi bears cake I love ice cream lollipop. Sweet liquorice croissant candy danish dessert icing. Cake macaroon gingerbread toffee sweet.",
    "avatar": new URL("../assets/avatars/avatar-6.png", import.meta.url).href,
    "status": "online"
  }, {
    "id": 7,
    "fullName": "Isabella Ross",
    "role": "Special Education Consultant",
    "about": "Biscuit powder oat cake donut brownie ice cream I love soufflé. I love tootsie roll I love powder tootsie roll.",
    "avatar": "",
    "status": "online"
  }, {
    "id": 8,
    "fullName": "Noah Berry",
    "role": "Copywriting Specialist",
    "about": "Bear claw ice cream lollipop gingerbread carrot cake. Brownie gummi bears chocolate muffin croissant jelly I love marzipan wafer.",
    "avatar": new URL("../assets/avatars/avatar-3.png", import.meta.url).href,
    "status": "away"
  },{
    "id": 10,
    "fullName": "Sophia Carter",
    "role": "Construction Surveyor",
    "about": "Cake pie jelly jelly beans. Marzipan lemon drops halvah cake. Pudding cookie lemon drops icing",
    "avatar": new URL("../assets/avatars/avatar-4.png", import.meta.url).href,
    "status": "away"
  }
]


export default defineComponent({
  components: {
    MessageItem
  },
  setup() {

    const $q = useQuasar()
    const size = ref({width: '200px', height: '200px'});

    return {
      $q,
      tab: ref('all'),
      message: ref(''),
      search: ref(''),
      size,
      contacts_list,
      selected_contact: ref({}),
      detail_list,
      data,
      onResize(size_dynamic) {
        size.value = size_dynamic;
      },

    }
  },
  mounted() {
    if (!this.$q.screen.lt.sm) {
      this.selected_contact = this.contacts_list[0];
    }
  }
})
</script>

<style>
.toolbar-color {
  border-radius: 8px;
}

.msg-background {
  background: linear-gradient(72.47deg, rgb(115, 103, 240) 0%, #fff 300%);
}

.q-message-text {
  padding: 8px !important;
}

.q-message-text--received {
  border-radius: 8px;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.2), 0 3px 4px rgba(0, 0, 0, 0.14), 0 3px 3px -2px rgba(0, 0, 0, 0.12)
}

.q-message-text--sent {
  border-radius: 8px;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.2), 0 3px 4px rgba(0, 0, 0, 0.14), 0 3px 3px -2px rgba(0, 0, 0, 0.12)
}

.q-message-text:last-child:before {
  display: none;
}

.msg-input .q-field__control {
  padding-right: 0px;
}
</style>
