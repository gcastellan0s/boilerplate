<template>
  <q-page class="q-pa-lg q-mt-md">
    <q-resize-observer @resize="onResize"/>

    <div class="row" v-if="!$q.screen.lt.sm">
      <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
        <q-card class="no-shadow" :class="$q.dark.isActive?'bg-secondary':''"
                :style="{'height':size['height']-122+'px !important'}"
                style="border-radius: 15px 0 0 15px;border-right: 1px solid rgba(0, 0, 0, 0.12);">
          <q-card-section class="text-h6 q-px-lg text-weight-bold"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            <q-btn @click="is_compose=true" class="full-width card_style" color="primary" no-caps label="Compose"/>
          </q-card-section>
          <div class="q-pa-none full-height overflow-auto" :style="{'height':size['height']-195+'px !important'}">
            <q-list dense padding>
              <q-item clickable @click="tab='all';selected_label='';is_email_selected=false">
                <q-item-section class="q-pl-sm q-pt-xs inline-block" :class="$q.dark.isActive ?'dark_text':''">
                  <q-avatar size="40px" :text-color="tab==='all'?'primary':''">
                    <Icon icon="tabler:mail"></Icon>
                  </q-avatar>
                  Inbox
                </q-item-section>
                <q-item-section side class="q-mr-sm">
                  <q-avatar size="22px" text-color="primary" color="deep-purple-1">
                    {{ getCount('all') }}
                  </q-avatar>
                </q-item-section>
              </q-item>
              <q-item clickable @click="tab='sent';selected_label='';is_email_selected=false">
                <q-item-section class="q-pl-sm q-pt-xs inline-block" :class="$q.dark.isActive ?'dark_text':''">
                  <q-avatar size="40px" :text-color="tab==='sent'?'primary':''">
                    <Icon icon="tabler:send"></Icon>
                  </q-avatar>
                  Sent
                </q-item-section>
                <q-item-section side class="q-mr-sm" v-if="getCount('sent')>0">
                  <q-avatar size="22px" text-color="primary" color="deep-purple-1">
                    {{ getCount('sent') }}
                  </q-avatar>
                </q-item-section>
              </q-item>
              <q-item clickable @click="tab='draft';selected_label='';is_email_selected=false">
                <q-item-section class="q-pl-sm q-pt-xs inline-block" :class="$q.dark.isActive ?'dark_text':''">
                  <q-avatar size="40px" :text-color="tab==='draft'?'primary':''">
                    <Icon icon="tabler:pencil"></Icon>
                  </q-avatar>
                  Draft
                </q-item-section>
                <q-item-section side class="q-mr-sm" v-if="getCount('draft')>0">
                  <q-avatar size="22px" text-color="primary" color="deep-purple-1">
                    {{ getCount('draft') }}
                  </q-avatar>
                </q-item-section>
              </q-item>
              <q-item clickable @click="tab='starred';selected_label='';is_email_selected=false">
                <q-item-section class="q-pl-sm q-pt-xs inline-block" :class="$q.dark.isActive ?'dark_text':''">
                  <q-avatar size="40px" :text-color="tab==='starred'?'primary':''">
                    <Icon icon="tabler:star"></Icon>
                  </q-avatar>
                  Starred
                </q-item-section>
                <q-item-section side class="q-mr-sm" v-if="getCount('starred')>0">
                  <q-avatar size="22px" text-color="primary" color="deep-purple-1">
                    {{ getCount('starred') }}
                  </q-avatar>
                </q-item-section>
              </q-item>
              <q-item clickable @click="tab='spam';selected_label='';is_email_selected=false">
                <q-item-section class="q-pl-sm q-pt-xs inline-block" :class="$q.dark.isActive ?'dark_text':''">
                  <q-avatar size="40px" :text-color="tab==='spam'?'primary':''">
                    <Icon icon="tabler:info-circle"></Icon>
                  </q-avatar>
                  Spam
                </q-item-section>
                <q-item-section side class="q-mr-sm" v-if="getCount('spam')>0">
                  <q-avatar size="22px" text-color="primary" color="deep-purple-1">
                    {{ getCount('spam') }}
                  </q-avatar>
                </q-item-section>
              </q-item>
              <q-item clickable @click="tab='trash';selected_label=''">
                <q-item-section class="q-pl-sm q-pt-xs inline-block" :class="$q.dark.isActive ?'dark_text':''">
                  <q-avatar size="40px" :text-color="tab==='trash'?'primary':''">
                    <Icon icon="tabler:trash"></Icon>
                  </q-avatar>
                  Trash
                </q-item-section>

                <q-item-section side class="q-mr-sm" v-if="getCount('trash')>0">
                  <q-avatar size="22px" text-color="primary" color="deep-purple-1">
                    {{ getCount('trash') }}
                  </q-avatar>
                </q-item-section>
              </q-item>

              <q-item-label header class="q-ml-md q-mt-md text-grey-6">LABELS</q-item-label>

              <q-item class="q-ml-md" clickable @click="selected_label='Work';selected_email={};is_email_selected=false;tab=''">
                <q-item-section side>
                  <q-icon size="10px" color="green" name="circle"/>
                </q-item-section>
                <q-item-section
                  :class="selected_label==='Work'?'text-primary text-weight-bold':($q.dark.isActive ?'dark_text':'')">
                  Work
                </q-item-section>
              </q-item>
              <q-item class="q-ml-md" clickable @click="selected_label='Company';selected_email={};is_email_selected=false;tab=''">
                <q-item-section side>
                  <q-icon size="10px" color="primary" name="circle"/>
                </q-item-section>
                <q-item-section
                  :class="selected_label==='Company'?'text-primary text-weight-bold':($q.dark.isActive ?'dark_text':'')">
                  Company
                </q-item-section>
              </q-item>
              <q-item class="q-ml-md" clickable @click="selected_label='Important';selected_email={};is_email_selected=false;tab=''">
                <q-item-section side>
                  <q-icon size="10px" color="info" name="circle"/>
                </q-item-section>
                <q-item-section
                  :class="selected_label==='Important'?'text-primary text-weight-bold':($q.dark.isActive ?'dark_text':'')">
                  Important
                </q-item-section>
              </q-item>
              <q-item class="q-ml-md" clickable @click="selected_label='Private';selected_email={};is_email_selected=false;tab=''">
                <q-item-section side>
                  <q-icon size="10px" color="red" name="circle"/>
                </q-item-section>
                <q-item-section
                  :class="selected_label==='Private'?'text-primary text-weight-bold':($q.dark.isActive ?'dark_text':'')">
                  Private
                </q-item-section>
              </q-item>
            </q-list>
          </div>
        </q-card>
      </div>
      <div class="col-lg-9 col-md-9 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered style="border-radius: 0 15px 15px 0;"
                :style="{'height':size['height']-122+'px !important'}">
          <q-card v-if="is_compose" style="min-width: 70%;" class="z-top bg-white absolute-bottom-right" flat>
            <q-list>
              <q-item class="q-pa-none">
                <div class="row text-grey-7 full-width text-subtitle1">
                  <div class="col-12 q-pa-sm q-pl-md bg-grey-3">Compose Mail
                    <q-icon size="24px" @click="is_compose=false" class="cursor-pointer float-right q-mr-sm"
                            name="close"/>
                  </div>
                  <div class="col-12 q-pt-xs">
                    <q-list separator class="rounded-borders">
                      <q-item-label class="text-subtitle1 q-py-none" header>
                        <q-input dense borderless label="To:"/>
                        <span class="float-right q-pt-sm q-mt-xs text-primary">CC | BCC</span>
                      </q-item-label>
                      <q-separator/>
                      <q-item-label class="text-subtitle1 q-py-none" header>
                        <q-input dense borderless label="Subject:"/>
                      </q-item-label>
                      <q-separator/>
                      <q-item-label class="text-subtitle1 q-py-none" header>
                        <q-input borderless
                                 label="Message"
                                 type="textarea"
                        />
                      </q-item-label>
                      <q-separator/>
                    </q-list>
                  </div>
                </div>
              </q-item>
            </q-list>
            <q-card-actions class="q-pt-none q-py-md block">
              <div class="row">
                <div class="col-12 full-width">
                  <q-btn color="primary" no-caps label="Send" icon-right="send"/>
                  <q-btn no-caps flat icon="attachment" color="grey"></q-btn>
                  <q-btn flat @click="is_compose=false" class="cursor-pointer float-right text-grey-6"
                         icon="delete"/>
                  <q-btn flat class="cursor-pointer float-right text-grey-6"
                         icon="more_vert"/>
                </div>
              </div>
            </q-card-actions>
          </q-card>
          <q-scroll-area :style="{'height':size['height']-130+'px !important'}">
            <q-list separator class="rounded-borders">
              <q-item-label v-if="!is_email_selected" header>
                <q-input dense borderless v-model="search" label="Search Email">
                  <template v-slot:prepend>
                    <q-icon name="search"/>
                  </template>
                  <template v-slot:append>
                    <q-icon name="refresh"/>
                    <q-icon name="more_vert"/>
                  </template>
                </q-input>
              </q-item-label>
              <q-item-label class="text-subtitle1" v-if="is_email_selected" header>
                <q-icon size="24px" class="cursor-pointer" @click="selected_email={};is_email_selected=false;"
                        name="chevron_left"/>
                Focused impactful open issues
                <template v-for="label in selected_email.labels">
                  <q-chip :dark="false" v-if="label_colors.hasOwnProperty(label)"
                          :style="{'background-color': label_colors[label]['color']}"
                          :text-color="label_colors[label]['text_color']"
                  >{{ label }}
                  </q-chip>
                </template>
                <q-icon size="24px" class="float-right" name="more_vert"/>
                <q-icon size="24px" class="float-right q-mr-sm" name="print"/>
              </q-item-label>
              <q-separator/>
              <q-item>
                <q-item-section avatar top class="full-width q-py-xs q-pr-none inline-block">
                  <q-checkbox v-if="!is_email_selected" dense class="q-pr-sm" v-model="main_checked" color="teal"/>
                  <q-avatar v-if="is_email_selected || getCount2>0"
                            size="30" :text-color="$q.dark.isActive ? 'dark_text' : 'grey-8'"
                            :class="$q.dark.isActive ? 'dark_text' : ''"
                  >
                    <Icon icon="tabler:trash" alt="Avatar"/>
                  </q-avatar>
                  <q-avatar v-if="is_email_selected || getCount2>0"
                            size="30" :text-color="$q.dark.isActive ? 'dark_text' : 'grey-8'"
                            :class="$q.dark.isActive ? 'dark_text' : ''"
                  >
                    <Icon icon="tabler:inbox" alt="Avatar"/>
                  </q-avatar>
                  <q-avatar v-if="is_email_selected || getCount2>0"
                            size="30" :text-color="$q.dark.isActive ? 'dark_text' : 'grey-8'"
                            :class="$q.dark.isActive ? 'dark_text' : ''"
                  >
                    <Icon icon="tabler:folder" alt="Avatar"/>
                    <q-menu>
                      <q-list dense>
                        <q-item dense>
                          <q-item-section side>
                            <Icon class="cursor-pointer" style="font-size: 20px;margin-left: 12px;"
                                  icon="tabler:alert-octagon"/>
                          </q-item-section>
                          <q-item-section>Spam</q-item-section>
                        </q-item>
                        <q-item dense>
                          <q-item-section side>
                            <Icon class="cursor-pointer" style="font-size: 20px;margin-left: 12px;"
                                  icon="tabler:trash"/>
                          </q-item-section>
                          <q-item-section>Trash</q-item-section>
                        </q-item>
                      </q-list>
                    </q-menu>
                  </q-avatar>
                  <q-avatar v-if="is_email_selected"
                            size="30" :text-color="$q.dark.isActive ? 'dark_text' : 'grey-8'"
                            :class="$q.dark.isActive ? 'dark_text' : ''"
                  >
                    <Icon icon="tabler:tag" alt="Avatar"/>
                    <q-menu>
                      <q-list>
                        <q-item dense clickable v-for="item in labels" :key="item.title"
                                @click.stop="setLabels(selected_email.id,item.label)">
                          <q-item-section avatar>
                            <q-icon size="10px" :color="item.color" name="circle"/>
                          </q-item-section>
                          <q-item-section>{{ item.label }}</q-item-section>
                        </q-item>
                      </q-list>
                    </q-menu>
                  </q-avatar>
                  <q-avatar v-if="getCount2>0 && !is_email_selected"
                            size="30" :text-color="$q.dark.isActive ? 'dark_text' : 'grey-8'"
                            :class="$q.dark.isActive ? 'dark_text' : ''"
                  >
                    <Icon icon="tabler:tag" alt="Avatar"/>
                    <q-menu>
                      <q-list>
                        <q-item v-close-popup dense clickable v-for="item in labels" :key="item.title"
                                @click.stop="setLabelsGroup(selected_email.id,item.label)">
                          <q-item-section avatar>
                            <q-icon size="10px" :color="item.color" name="circle"/>
                          </q-item-section>
                          <q-item-section>{{ item.label }}</q-item-section>
                        </q-item>
                      </q-list>
                    </q-menu>
                  </q-avatar>
                  <q-icon class="float-right" name="chevron_right" color="grey-8"/>
                  <q-icon class="float-right" name="chevron_left" color="grey-8"/>
                  <span class="text-grey-6 float-right">1-10 of 653</span>
                </q-item-section>
              </q-item>
              <q-item v-if="!is_email_selected" clickable @click="selectEmail(item)" v-for="item in getData">
                <q-item-section avatar top class="inline-block">
                  <q-checkbox dense class="q-pr-sm" v-model="item.checked" color="teal"/>
                  <q-icon name="star_border" v-if="item.folder!=='starred'" @click.stop="star(item)" color="grey-8"/>
                  <q-icon name="star" v-else color="yellow" @click.stop="unstar(item)"/>
                </q-item-section>


                <q-item-section>
                  <q-item-label lines="1">
                    <span class="q-mr-md">
                      <q-avatar size="30px" v-if="item.avatar">
                        <img alt="" :src="item.avatar">
                      </q-avatar>
                      <q-avatar v-else size="30px" color="grey-2" text-color="deep-orange-4">
                        {{ item.name.substring(0, 2) }}
                      </q-avatar>
                    </span>
                    <span class="text-weight-medium text-subtitle2 "
                          :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ item.name }}</span>
                    <span class="q-ml-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> {{
                        item.body
                      }}</span>
                  </q-item-label>
                </q-item-section>

                <q-item-section top side>
                  <div class="text-grey-8 q-gutter-xs">
                    <template v-for="label in item.labels">
                      <q-icon size="10px" v-if="label_colors.hasOwnProperty(label)"
                              :color="label_colors[label]['text_color']" name="circle"/>
                    </template>
                    <span style="width: 70px" class="inline-block text-grey-6 text-right">{{ item.time }}</span>
                  </div>
                </q-item-section>
              </q-item>
              <q-separator/>
              <div class="mail_bg_color q-py-sm">
                <q-card class="q-ma-lg q-pt-md" v-for="item in 2" flat v-if="is_email_selected">
                  <q-list bordered>
                    <q-item class="q-mb-sm">
                      <q-item-section avatar>
                        <q-avatar v-if="selected_email.avatar">
                          <img alt="" :src="selected_email.avatar">
                        </q-avatar>
                        <q-avatar v-else color="grey-2" text-color="deep-orange-4">
                          {{ selected_email.name.substring(0, 2) }}
                        </q-avatar>

                      </q-item-section>

                      <q-item-section>
                        <q-item-label>{{ selected_email.name }}</q-item-label>
                        <q-item-label caption lines="1"> myEmail@email.com</q-item-label>
                      </q-item-section>

                      <q-item-section side class="inline-block">
                        <q-icon class="float-right q-mt-xs q-mr-md" name="more_vert" color="grey-8"/>
                        <q-icon class="float-right q-mt-xs q-mr-md" name="star_border" color="grey-8"/>
                        <q-icon class="float-right q-mt-xs q-mr-md" name="attachment" color="grey-8"/>
                        <span class="text-grey-6 float-right q-mr-md q-mt-sm">June 20th 2020, 08:30 AM</span>
                      </q-item-section>
                    </q-item>
                    <q-item>
                      <div class="row text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                        <p>Greetings!</p>
                        <p>It is a long established fact that a reader will be distracted by the readable content of a
                          page when looking at its layout.The point of using Lorem Ipsum is that it has a more-or-less
                          normal distribution of letters, as opposed to using 'Content here, content here',making it
                          look
                          like readable English.
                        </p>
                        <p>
                          There are many variations of passages of Lorem Ipsum available, but the majority have suffered
                          alteration in some form, by injected humour, or randomised words which don't look even
                          slightly
                          believable.
                        </p>
                        <p>
                          Sincerely yours,<br>
                          <span class="text-weight-medium">Envato Design Team</span>
                        </p>
                      </div>
                    </q-item>
                  </q-list>
                </q-card>
                <q-card class="q-ma-lg q-pt-md" flat v-if="is_email_selected">
                  <q-list>
                    <q-item>
                      <div class="row text-grey-7 full-width text-subtitle1">
                        <div class="col-12">Reply to {{ selected_email.name }}</div>
                        <div class="col-12 q-py-md">
                          <q-editor v-model="editor" min-height="6rem"/>
                        </div>
                      </div>
                    </q-item>
                  </q-list>
                  <q-card-actions class="q-pt-none q-pb-md q-pr-md" align="right">
                    <q-btn no-caps flat icon="attachment" color="grey">Attachments</q-btn>
                    <q-btn color="primary" no-caps label="Send" icon="send"/>
                  </q-card-actions>
                </q-card>
              </div>
            </q-list>
          </q-scroll-area>
        </q-card>
      </div>
    </div>

    <div v-else>

    </div>
  </q-page>
</template>


<script>
import {defineComponent, ref} from 'vue';
import {useQuasar} from "quasar";

const data = ref([
  {
    "id": 1,
    "checked": false,
    "color": "red",
    "time": "08:40 AM",
    "name": "Monica Geller",
    "role": "Frontend Developer",
    "body": "Focused impactful open issues from the project of GitHub",
    "avatar": new URL("../assets/avatars/avatar-5.png", import.meta.url).href,
    "status": "offline",
    "folder": "spam",
    "labels": ['Work', 'Company', 'Important']
  }, {
    "id": 2,
    "checked": false,
    "color": "info",
    "time": "12:12 AM",
    "name": "Joey Tribbiani",
    "role": "UI/UX Designer",
    "body": "Hey Katy, Dessert soufflé tootsie roll soufflé carrot cake halvah jelly.",
    "avatar": new URL("../assets/avatars/avatar-2.png", import.meta.url).href,
    "status": "busy",
    "folder": "sent",
    "labels": ['Work', 'Private']
  }, {
    "id": 3,
    "checked": false,
    "color": "primary",
    "time": "12:44 AM",
    "name": "Marshall Eriksen",
    "role": "Town planner",
    "body": "Hey Katy, Soufflé apple pie caramels soufflé tiramisu bear claw.",
    "avatar": "",
    "status": "busy",
    "folder": "sent",
    "labels": ['Company', 'Private']
  }, {
    "id": 4,
    "checked": false,
    "color": "green",
    "time": "Yesterday",
    "name": "Phoebe Buffay",
    "role": "Data scientist",
    "body": "Hey Katy, Tart croissant jujubes gummies macaroon Icing sweet.",
    "avatar": "",
    "status": "online",
    "folder": "daft",
    "labels": ['Work', 'Company']
  }, {
    "id": 5,
    "checked": false,
    "color": "primary",
    "time": "Yesterday",
    "name": "Phoebe Buffay",
    "role": "Dietitian",
    "body": "Hey Katy, Tart croissant jujubes gummies macaroon Icing sweet.",
    "avatar": new URL("../assets/avatars/avatar-5.png", import.meta.url).href,
    "status": "busy",
    "folder": "starred",
    "labels": ['Work', 'Private']
  }, {
    "id": 6,
    "checked": false,
    "color": "info",
    "time": "15 May",
    "name": "Ted Mosby",
    "role": "Marketing executive",
    "body": "Hey Katy, I love Pudding cookie chocolate sweet tiramisu jujubes I love danish.",
    "avatar": new URL("../assets/avatars/avatar-6.png", import.meta.url).href,
    "status": "online",
    "folder": "starred",
    "labels": ['Company', 'Private']
  }, {
    "id": 7,
    "checked": false,
    "color": "primary",
    "time": "20 Apr",
    "name": "Lily Aldrin",
    "role": "Special educational needs teacher",
    "body": "Hey Katy, I love danish. Cupcake I love carrot cake sugar plum I love.",
    "avatar": "",
    "status": "online",
    "folder": "sent",
    "labels": ['Work', 'Company']
  }, {
    "id": 8,
    "checked": false,
    "color": "green",
    "time": "25 Mar",
    "name": "Robin Scherbatsky",
    "role": "Advertising copywriter",
    "body": "Hey Katy, Chocolate cake pudding chocolate bar ice cream bonbon lollipop.",
    "avatar": new URL("../assets/avatars/avatar-3.png", import.meta.url).href,
    "status": "away",
    "folder": "starred",
    "labels": ['Work', 'Private']
  }, {
    "id": 10,
    "checked": false,
    "color": "red",
    "time": "25 Feb",
    "name": "Shelby Grace",
    "role": "Building surveyor",
    "body": "Hey Katy, Icing gummi bears ice cream croissant dessert wafer.",
    "avatar": new URL("../assets/avatars/avatar-4.png", import.meta.url).href,
    "status": "away",
    "folder": "starred",
    "labels": ['Company', 'Private']
  }
])


export default defineComponent({
  components: {},
  setup() {

    const $q = useQuasar()
    const size = ref({width: '200px', height: '200px'});

    return {
      is_compose: ref(false),
      $q,
      editor: ref("Write your message..."),
      tab: ref('all'),
      selected_label: ref(''),
      message: ref(''),
      search: ref(''),
      main_checked: ref(false),
      size,
      is_email_selected: ref(false),
      selected_email: ref({}),
      data,
      onResize(size_dynamic) {
        size.value = size_dynamic;
      },
      labels: [
        {
          color: 'positive',
          label: 'Work'
        },
        {
          color: 'primary',
          label: 'Company'
        },
        {
          color: 'warning',
          label: 'Important'
        },
        {
          color: 'negative',
          label: 'Private'
        }
      ],
    }
  },
  methods: {
    selectEmail(item) {
      this.is_email_selected = true;
      this.selected_email = item;
    },
    getCount(type) {

      if (type === 'all') {
        return this.data.length
      }

      return this.data.filter((item) => {
        return item.folder.toLowerCase() === type.toLowerCase()
      }).length
    },
    star(item) {
      let id = item.id

      let index = this.data.findIndex((item) => {
        return item.id === id
      })
      this.data[index]["folder"] = 'starred'
    },
    unstar(item) {
      let id = item.id

      let index = this.data.findIndex((item) => {
        return item.id === id
      })
      this.data[index]["folder"] = 'inbox'
    },
    setLabels(id, label) {
      let index = this.data.findIndex((item) => {
        return item.id === id
      })

      if (this.data[index].labels.includes(label)) {
        this.data[index].labels = this.data[index].labels.filter((item) => {
          return item !== label
        })
      } else {
        this.data[index].labels.push(label)
      }
      this.selected_email = this.data[index]
    },
    setLabelsGroup(id, label) {

      let selected_items = this.getData.filter((item) => {
        return item.checked
      })

      selected_items.filter((item) => {
        if (item.labels.includes(label)) {
          item.labels = item.labels.filter((item) => {
            return item !== label
          })
        } else {
          item.labels.push(label)
        }
      })
      this.data.filter((item) => {
        return item.checked
      }).map((item) => {
        item.checked = false
      })
    }
  },
  computed: {
    label_colors() {
      return {
        'Work': {
          color: this.$q.dark.isActive ? '#324b50' : '#e1f6e8',
          text_color: 'positive',
        },
        'Company': {
          color: this.$q.dark.isActive ? '#3a3c64' : '#e8e7fd',
          text_color: 'primary',
        },
        'Important': {
          color: this.$q.dark.isActive ? '#51454a' : '#ffefe2',
          text_color: 'warning',
        },
        'Private': {
          color: this.$q.dark.isActive ? '#4e394b' : '#fde4e3',
          text_color: 'negative',
        }
      }
    },
    getData() {

      if (this.selected_label) {
        return this.data.filter((item) => {
          return item.labels.includes(this.selected_label)
        })
      }

      if (this.tab === 'all') {
        return this.data
      }
      let self = this;
      return this.data.filter((item) => {
        return item.folder.toLowerCase() === self.tab.toLowerCase()
      })
    },
    getCount2() {
      return this.getData.filter((item) => {
        return item.checked
      }).length
    }
  }
})
</script>

<style>
.mail_bg_color {
  background-color: #f3f3f7;
}
</style>
