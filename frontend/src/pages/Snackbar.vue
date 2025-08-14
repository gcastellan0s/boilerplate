<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Basic Snackbar
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn color="primary" @click="showNotif2" label="Open Snackbar" no-caps/>

          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">With Action</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Basic Snackbar with actions
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn color="primary" @click="showNotif8" label="Open Snackbar" no-caps/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Multi Line</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Multi Line Snackbar with actions
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn color="primary" @click="showNotif3" label="Open Snackbar" no-caps/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Timeout progress</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Snackbar with timeout progress
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn color="primary" @click="showNotif4" label="Open Snackbar" no-caps/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Position</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Position of Snackbar
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <div class="q-pa-md q-gutter-y-sm column items-center">
              <div>
                <div class="row q-gutter-sm">
                  <q-btn round size="sm" color="secondary" @click="showNotif('top-left')">
                    <q-icon name="arrow_back" class="rotate-45"/>
                  </q-btn>
                  <q-btn round size="sm" color="accent" @click="showNotif('top')">
                    <q-icon name="arrow_upward"/>
                  </q-btn>
                  <q-btn round size="sm" color="secondary" @click="showNotif('top-right')">
                    <q-icon name="arrow_upward" class="rotate-45"/>
                  </q-btn>
                </div>
              </div>

              <div>
                <div class="row q-gutter-sm">
                  <div>
                    <q-btn round size="sm" color="accent" @click="showNotif('left')">
                      <q-icon name="arrow_back"/>
                    </q-btn>
                  </div>
                  <div>
                    <q-btn round size="sm" color="accent" @click="showNotif('center')">
                      <q-icon name="fullscreen_exit"/>
                    </q-btn>
                  </div>
                  <div>
                    <q-btn round size="sm" color="accent" @click="showNotif('right')">
                      <q-icon name="arrow_forward"/>
                    </q-btn>
                  </div>
                </div>
              </div>

              <div>
                <div class="row q-gutter-sm">
                  <div>
                    <q-btn round size="sm" color="secondary" @click="showNotif('bottom-left')">
                      <q-icon name="arrow_forward" class="rotate-135"/>
                    </q-btn>
                  </div>
                  <div>
                    <q-btn round size="sm" color="accent" @click="showNotif('bottom')">
                      <q-icon name="arrow_downward"/>
                    </q-btn>
                  </div>
                  <div>
                    <q-btn round size="sm" color="secondary" @click="showNotif('bottom-right')">
                      <q-icon name="arrow_forward" class="rotate-45"/>
                    </q-btn>
                  </div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Predefined Types</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Predefined Types of Snackbar
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn no-caps unelevated color="positive" @click="triggerPositive" label="Trigger 'positive'"/>
            <q-btn no-caps unelevated color="negative" @click="triggerNegative" label="Trigger 'negative'"/>
            <q-btn no-caps unelevated color="warning" text-color="dark" @click="triggerWarning"
                   label="Trigger 'warning'"/>
            <q-btn no-caps unelevated color="info" @click="triggerInfo" label="Trigger 'info'"/>
            <q-btn no-caps unelevated color="grey-8" @click="triggerOngoing" label="Trigger 'ongoing'"/>
          </q-card-section>
        </q-card>
      </div>

    </div>
  </q-page>
</template>

<script>

import {useQuasar} from "quasar";

const alerts = [
  {color: 'negative', message: 'Woah! Danger! You are getting good at this!', icon: 'report_problem'},
  {message: 'You need to know about this!', icon: 'warning'},
  {message: 'Wow! Nice job!', icon: 'thumb_up'},
  {color: 'teal', message: 'Quasar is cool! Right?', icon: 'tag_faces'},
  {color: 'purple', message: 'Jim just pinged you', avatar: 'https://cdn.quasar.dev/img/boy-avatar.png'},
  {
    multiLine: true,
    message: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic quisquam non ad sit assumenda consequuntur esse inventore officia. Corrupti reiciendis impedit vel, fugit odit quisquam quae porro exercitationem eveniet quasi.'
  }
]

export default {
  name: "Snackbar",
  methods: {
    showNotif8() {
      this.$q.notify({
        message: 'Hello, I\'m a snackbar',
        color: 'primary',
        textColor: 'white',
        icon: 'cloud_done',
        position: 'top',
        actions: [
          {
            label: 'Dismiss',
            color: 'white',
            handler: () => {
              console.log('wooow');
            }
          }
        ]
      })
    },
    showNotif2() {
      this.$q.notify({
        message: 'Hello, I\'m a snackbar',
        color: 'primary',
        textColor: 'white',
        icon: 'cloud_done',
        position: 'bottom',
      })
    },
    showNotif3() {
      this.$q.notify({
        message: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic quisquam non ad sit assumenda consequuntur esse inventore officia. Corrupti reiciendis impedit vel, fugit odit quisquam quae porro exercitationem eveniet quasi.',
        color: 'primary',
        multiLine: true,
        avatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
        actions: [
          {
            label: 'Reply', color: 'yellow', handler: () => { /* ... */
            }
          }
        ]
      })
    },
    showNotif4() {
      this.$q.notify({
        progress: true,
        message: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic quisquam non ad sit assumenda consequuntur esse inventore officia. Corrupti reiciendis impedit vel, fugit odit quisquam quae porro exercitationem eveniet quasi.',
        color: 'primary',
        multiLine: true,
        avatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
        actions: [
          {
            label: 'Reply', color: 'yellow', handler: () => { /* ... */
            }
          }
        ]
      })

      setTimeout(() => {
        this.$q.notify({
          progress: true,
          message: 'Jim emailed you.',
          icon: 'mail',
          color: 'white',
          textColor: 'primary'
        })
      }, 2000)

      setTimeout(() => {
        this.$q.notify({
          progress: true,
          message: 'Jim pinged you.',
          color: 'purple',
          avatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
          actions: [
            {
              label: 'Reply', color: 'yellow', handler: () => { /* ... */
              }
            }
          ]
        })
      }, 3200)
    }
  },
  setup() {
    const $q = useQuasar()

    return {
      showNotif(position) {
        const {color, textColor, multiLine, icon, message, avatar} = alerts[
        Math.floor(Math.random(alerts.length) * 10) % alerts.length
          ]
        const random = Math.random() * 100

        const twoActions = random > 70
        const buttonColor = color ? 'white' : void 0

        $q.notify({
          color,
          textColor,
          icon: random > 30 ? icon : null,
          message,
          position,
          avatar,
          multiLine,
          actions: twoActions
            ? [
              {
                label: 'Reply', color: buttonColor, handler: () => { /* console.log('wooow') */
                }
              },
              {
                label: 'Dismiss', color: 'yellow', handler: () => { /* console.log('wooow') */
                }
              }
            ]
            : (random > 40
                ? [{
                  label: 'Reply', color: buttonColor, handler: () => { /* console.log('wooow') */
                  }
                }]
                : null
            ),
          timeout: Math.random() * 5000 + 3000
        })
      },
      triggerPositive() {
        $q.notify({
          type: 'positive',
          message: 'This is a "positive" type notification.'
        })
      },

      triggerNegative() {
        $q.notify({
          type: 'negative',
          message: 'This is a "negative" type notification.'
        })
      },

      triggerWarning() {
        $q.notify({
          type: 'warning',
          message: 'This is a "warning" type notification.'
        })
      },

      triggerInfo() {
        $q.notify({
          type: 'info',
          message: 'This is a "info" type notification.'
        })
      },

      triggerOngoing() {
        // we need to get the notification reference
        // otherwise it will never get dismissed ('ongoing' type has timeout 0)
        const notif = $q.notify({
          type: 'ongoing',
          message: 'Looking up the search terms...'
        })

        // simulate delay
        setTimeout(() => {
          notif({
            type: 'positive',
            message: 'Found the results that you were looking for',
            timeout: 1000
          })
        }, 4000)
      }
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
