<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Basic list example with simple items and no header.
            </div>
          </q-card-section>
          <q-card-section>
            <q-list>
              <q-item v-for="item in items">
                <q-item-section :class="$q.dark.isActive ? 'dark_text' : ''">
                  {{ item }}
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Rounded</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Rounded list example with simple items and no header.
            </div>
          </q-card-section>
          <q-card-section>
            <q-list>
              <q-item clickable class="rounded-borders card_style" v-for="item in items2">
                <q-item-section side>
                  <q-avatar size="35px">
                    <Icon :icon="item.props.prependIcon"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"/>
                  </q-avatar>
                </q-item-section>
                <q-item-section :class="$q.dark.isActive ? 'dark_text' : ''">
                  {{ item.title }}
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Density</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Dense list example with simple items and no header.
            </div>
          </q-card-section>
          <q-card-section>
            <q-list>
              <q-item dense v-for="item in items3" clickable>
                <q-item-section :class="$q.dark.isActive ? 'dark_text' : ''">
                  {{ item.title }}
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Nav</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Basic list example with simple items and no header.
            </div>
          </q-card-section>
          <q-card-section>
            <q-list>
              <q-item dense clickable class="rounded-borders" v-for="item in items4">
                <q-item-section side>
                  <q-avatar size="35px">
                    <Icon :icon="item.prependIcon" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"/>
                  </q-avatar>
                </q-item-section>
                <q-item-section :class="$q.dark.isActive ? 'dark_text' : ''">
                  {{ item.title }}
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Action and item group</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Action and item group list example with simple items and no header.
            </div>
          </q-card-section>
          <q-card-section>
            <q-list>
              <q-item tag="label" v-ripple :class="check1?'bg-primary text-white':''">
                <q-item-section side top>
                  <q-checkbox v-model="check1" :color="check1?'grey-8':'primary'"/>
                </q-item-section>

                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : ''">Notifications</q-item-label>
                  <q-item-label caption :class="check1?'text-white':''+($q.dark.isActive ? ' dark_text' : '')">
                    Notify me about updates to apps or games that I downloaded
                  </q-item-label>
                </q-item-section>
              </q-item>

              <q-item tag="label" v-ripple :class="check2?'bg-primary text-white':''">
                <q-item-section side top>
                  <q-checkbox v-model="check2" :color="check2?'grey-8':'primary'"/>
                </q-item-section>

                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : ''">Sound</q-item-label>
                  <q-item-label caption :class="check2?'text-white':''+($q.dark.isActive ? ' dark_text' : '')">
                    Auto-update apps at any time. Data charges may apply
                  </q-item-label>
                </q-item-section>
              </q-item>

              <q-item tag="label" v-ripple :class="check3?'bg-primary text-white':''">
                <q-item-section side top>
                  <q-checkbox v-model="check3" :color="check3?'grey-8':'primary'"/>
                </q-item-section>

                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : ''">Auto-add widgets</q-item-label>
                  <q-item-label caption :class="check3?'text-white':''+($q.dark.isActive ? ' dark_text' : '')">
                    Automatically add home screen widgets when downloads complete
                  </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Sub Group</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Sub group list example with simple items and no header.
            </div>
          </q-card-section>
          <q-card-section>
            <q-list bordered class="rounded-borders">

              <q-expansion-item
                expand-separator
                icon="home"
                label="Home" :header-class="$q.dark.isActive ? 'dark_text' : ''"
                default-opened
              >
              </q-expansion-item>
              <q-expansion-item
                expand-separator
                icon="people"
                label="Users" :header-class="$q.dark.isActive ? 'dark_text' : ''"
                default-opened
              >
                <q-expansion-item
                  :header-inset-level="1" :header-class="$q.dark.isActive ? 'dark_text' : ''"
                  :content-inset-level="1"
                  expand-separator
                  label="Admin"
                  default-opened
                >

                  <q-item dense clickable class="rounded-borders" :header-inset-level="2" v-for="item in admins">
                    <q-item-section side>
                      <q-avatar size="35px">
                        <Icon :icon="item[1]"/>
                      </q-avatar>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ item[0] }}</q-item-label>
                    </q-item-section>
                  </q-item>

                </q-expansion-item>

                <q-expansion-item :header-inset-level="1" :content-inset-level="1" expand-separator
                                  label="Actions" :header-class="$q.dark.isActive ? 'dark_text' : ''">
                  <q-item dense clickable class="rounded-borders" :header-inset-level="2" v-for="item in cruds">
                    <q-item-section side>
                      <q-avatar size="35px">
                        <Icon :icon="item[1]"/>
                      </q-avatar>
                    </q-item-section>
                    <q-item-section>
                      <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ item[0] }}</q-item-label>
                    </q-item-section>
                  </q-item>
                </q-expansion-item>

              </q-expansion-item>

            </q-list>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Two lines and subheader</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Action and item group list example with simple items and no header.
            </div>
          </q-card-section>
          <q-card-section>
            <q-list>
              <q-item clickable v-ripple>
                <q-item-section avatar top>
                  <q-avatar icon="folder" color="grey" text-color="white"/>
                </q-item-section>

                <q-item-section>
                  <q-item-label lines="1" :class="$q.dark.isActive ? 'dark_text' : ''">Photos</q-item-label>
                  <q-item-label caption>Jan 9, 2014</q-item-label>
                </q-item-section>

                <q-item-section side>
                  <q-icon name="info" color="green"/>
                </q-item-section>
              </q-item>

              <q-item clickable v-ripple>
                <q-item-section avatar top>
                  <q-avatar icon="folder" color="grey" text-color="white"/>
                </q-item-section>

                <q-item-section>
                  <q-item-label lines="1" :class="$q.dark.isActive ? 'dark_text' : ''">Recipes</q-item-label>
                  <q-item-label caption>Jan 17, 2014</q-item-label>
                </q-item-section>

                <q-item-section side>
                  <q-icon name="info"/>
                </q-item-section>
              </q-item>

              <q-item clickable v-ripple>
                <q-item-section avatar top>
                  <q-avatar icon="folder" color="grey" text-color="white"/>
                </q-item-section>

                <q-item-section>
                  <q-item-label lines="1" :class="$q.dark.isActive ? 'dark_text' : ''">Work</q-item-label>
                  <q-item-label caption>Jan 28, 2014</q-item-label>
                </q-item-section>

                <q-item-section side>
                  <q-icon name="info"/>
                </q-item-section>
              </q-item>

              <q-separator spaced/>
              <q-item-label header>Files</q-item-label>

              <q-item clickable v-ripple>
                <q-item-section avatar top>
                  <q-avatar icon="assignment" color="grey" text-color="white"/>
                </q-item-section>

                <q-item-section>
                  <q-item-label lines="1" :class="$q.dark.isActive ? 'dark_text' : ''">Vacation itinerary</q-item-label>
                  <q-item-label caption>Jan 20, 2014</q-item-label>
                </q-item-section>

                <q-item-section side>
                  <q-icon name="info"/>
                </q-item-section>
              </q-item>

              <q-item clickable v-ripple>
                <q-item-section avatar top>
                  <q-avatar icon="place" color="grey" text-color="white"/>
                </q-item-section>

                <q-item-section>
                  <q-item-label lines="1" :class="$q.dark.isActive ? 'dark_text' : ''">Kitchen remodel</q-item-label>
                  <q-item-label caption>Jan 10, 2014</q-item-label>
                </q-item-section>

                <q-item-section side>
                  <q-icon name="info" color="amber"/>
                </q-item-section>
              </q-item>

            </q-list>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Three Line</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Three item list example with simple items and no header.
            </div>
          </q-card-section>
          <q-card-section>
            <q-list>
              <q-item dense clickable class="rounded-borders" v-for="item in items5">
                <q-item-section side>
                  <q-avatar size="35px">
                    <img alt="" :src="item.prependAvatar"/>
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ item.title }}</q-item-label>
                  <q-item-label v-html="item.subtitle" class="ellipsis-2-lines"
                                :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"></q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">User List</div>
          </q-card-section>
          <q-card-section>
            <q-list>
              <q-item clickable class="rounded-borders" v-for="item in users">
                <q-item-section side>
                  <q-avatar size="35px">
                    <img alt="" :src="item.avatar"/>
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ item.name }}</q-item-label>
                  <q-item-label class="ellipsis-2-lines" caption
                                :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    <q-badge rounded color="green" dense/>
                    {{ item.status }}

                    <span class="q-ml-sm">{{ item.lastVisited }}</span>
                  </q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-btn label="Add" color="primary" no-caps></q-btn>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Progress List</div>
          </q-card-section>
          <q-card-section>
            <q-list>
              <q-item clickable class="rounded-borders" v-for="item in languageProgress">
                <q-item-section side>
                  <q-avatar size="35px" color="grey-2">
                    <Icon :icon="item.avatar"/>
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ item.title }}</q-item-label>
                  <q-item-label class="q-pt-sm">
                    <q-linear-progress :value="(item.amount/100)" :color="resolveStatusColor[item.language]" rounded
                                       height="5px"/>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import {Icon} from "@iconify/vue/dist/iconify";
import avatar1 from '../assets/avatars/avatar-1.png'
import avatar2 from '../assets/avatars/avatar-2.png'
import avatar3 from '../assets/avatars/avatar-3.png'
import avatar4 from '../assets/avatars/avatar-4.png'

export default {
  name: "List",
  components: {Icon},
  data() {
    return {
      items: ['Cras justo odio', 'Dapibus ac facilisis in', 'Morbi leo risus', 'Porta ac consectetur ac'],
      items2: [
        {
          title: 'Cupcake sesame snaps dessert marzipan.',
          value: 1,
          props: {
            prependIcon: 'tabler-brand-instagram',
            rounded: 'xl',
          },
        },
        {
          title: 'Jelly beans jelly-o gummi bears chupa chups marshmallow.',
          value: 2,
          props: {
            prependIcon: 'tabler-brand-facebook',
            rounded: 'xl',
          },
        },
        {
          title: 'Bonbon macaroon gummies pie jelly',
          value: 3,
          props: {
            prependIcon: 'tabler-brand-twitter',
            rounded: 'xl',
          },
        },
        {
          title: 'halvah icing marshmallow',
          value: 4,
          props: {
            prependIcon: 'tabler-brand-instagram',
            rounded: 'xl',
          },
        },
      ],
      items3: [
        {title: 'halvah icing marshmallow', value: 1},
        {title: 'Cake caramels donut danish muffin biscuit', value: 2},
        {title: 'Chocolate cake pie lollipop', value: 3},
        {title: 'Apple pie toffee pudding gummi bears', value: 4},
        {title: 'Jujubes chupa chups cheesecake tart', value: 5},
        {title: 'Candy fruitcake bonbon sesame snaps dessert', value: 6},
        {title: 'Candy wafer tiramisu sugar plum sweet.', value: 7},
        {title: 'Toffee gingerbread muffin macaroon cotton candy bonbon lollipop.', value: 8},
      ],
      items4: [
        {title: 'My Files', value: 1, prependIcon: 'tabler-folder'},
        {title: 'Shared with me', value: 2, prependIcon: 'tabler-users'},
        {title: 'Starred', value: 3, prependIcon: 'tabler-star'},
        {title: 'Recent', value: 4, prependIcon: 'tabler-history'},
        {title: 'Offline', value: 5, prependIcon: 'tabler-circle-check'},
        {title: 'Uploads', value: 6, prependIcon: 'tabler-upload'},
        {title: 'Backups', value: 7, prependIcon: 'tabler-cloud-upload'},
      ],
      check1: false,
      check2: false,
      check3: false,
      resolveStatusColor: {
        react: 'info',
        bootstrap: 'primary',
        vue: 'success',
        angular: 'error',
        javascript: 'warning',
      },
      items5: [
        {
          prependAvatar: avatar1,
          title: 'Brunch this weekend?',
          subtitle: `<span class="text-primary">Ali Connors</span> &mdash; I'
          ll be in your
          neighborhood doing
          errands this
          weekend
          . Do
          you want
          to hang
          out? `,
        },
        {
          prependAvatar: avatar2,
          title: 'Summer BBQ',
          subtitle: `<span class="text-primary">to Alex, Scott, Jennifer</span> &mdash; Wish I could come, but I'm outof town this weekend.`,
        },
        {
          prependAvatar: avatar3,
          title: 'Oui oui',
          subtitle: '<span class="text-primary">Sandra Adams</span> &mdash; Do you have Paris recommendations? Have you ever been?',
        },
        {
          prependAvatar: avatar4,
          title: 'Birthday gift',
          subtitle: '<span class="text-primary">Trevor Hansen</span> &mdash; Have any ideas about what we should get Heidi for her birthday?',
        },
      ],
      cruds: [
        [
          'Create',
          'tabler-plus',
        ],
        [
          'Read',
          'tabler-file',
        ],
        [
          'Update',
          'tabler-reload',
        ],
        [
          'Delete',
          'tabler-trash',
        ],
      ],
      admins: [
        [
          'Management',
          'tabler-users',
        ],
        [
          'Settings',
          'tabler-settings',
        ],
      ],
      users: [
        {
          avatar: avatar1,
          name: 'Caroline Black',
          status: 'Online',
          lastVisited: '13 minutes ago',
        },
        {
          avatar: avatar2,
          name: 'Alfred Copeland',
          status: 'Away',
          lastVisited: '11 minutes ago',
        },
        {
          avatar: avatar3,
          name: 'Celia Schneider',
          status: 'Offline',
          lastVisited: '9 minutes ago',
        },
        {
          avatar: avatar4,
          name: 'Max Rogan',
          status: 'In Meeting',
          lastVisited: '28 minutes ago',
        },
      ],
      languageProgress: [
        {
          avatar: 'tabler-brand-react',
          title: 'React is a JavaScript library for building user interfaces',
          language: 'react',
          amount: 90,
        },
        {
          avatar: 'tabler-brand-bootstrap',
          title: 'Bootstrap is an open source toolkit',
          language: 'bootstrap',
          amount: 80,
        },
        {
          avatar: 'tabler-brand-vue',
          title: 'Vue.js is the Progressive JavaScript Framework',
          language: 'vue',
          amount: 65,
        },
        {
          avatar: 'tabler-brand-angular',
          title: 'Angular implements Functional Programming concepts',
          language: 'angular',
          amount: 75,
        },
        {
          avatar: 'tabler-brand-javascript',
          title: 'JavaScript is the programming language of the Web',
          language: 'javascript',
          amount: 70,
        },
      ]


    }
  }
}
</script>

<style scoped>

.subtitle {
  font-size: 0.9375rem;
  font-weight: 400;
  letter-spacing: normal;
  text-transform: none;
}
</style>
