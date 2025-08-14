<template>
  <div class="fit">
    <q-card class="no-shadow card_style fit" bordered>
      <q-card-section class="">
        <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Fullscreen</div>
        <div class="text-caption" :class="$q.dark.isActive ?'dark_text':''">
          Due to limited space, full-screen dialogs may be more appropriate for mobile devices than dialogs used on
          devices with larger screens.

        </div>

      </q-card-section>
      <q-card-section>
        <q-btn label="Click Me" color="primary" @click="dialog = true" no-caps/>
      </q-card-section>
    </q-card>

    <q-dialog
      v-model="dialog"
      persistent
      :maximized="maximizedToggle"
      transition-show="slide-up"
      transition-hide="slide-down"
    >
      <q-card>
        <q-bar class="bg-primary text-white q-pa-lg">

          <q-btn dense flat icon="close" v-close-popup class="q-mr-sm">
            <q-tooltip class="bg-white text-primary">Close</q-tooltip>
          </q-btn>
          Settings

          <q-space/>

          <q-btn dense flat color="primary" text-color="white" @click="dialog = false" label="Save">
          </q-btn>
        </q-bar>

        <q-card-section class="q-pa-none">
          <q-list>
            <q-item-label header>User Controls</q-item-label>
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ?'dark_text':''">Content filtering</q-item-label>
                <q-item-label caption :class="$q.dark.isActive ?'dark_text':''">Set the content filtering level to restrict apps that can be downloaded
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ?'dark_text':''">Password</q-item-label>
                <q-item-label caption :class="$q.dark.isActive ?'dark_text':''">Require password for purchase or use password to restrict purchase</q-item-label>
              </q-item-section>
            </q-item>
            <q-separator/>
            <q-item-label header>General</q-item-label>
            <q-item tag="label" v-ripple :class="check1?'bg-primary text-white':''">
              <q-item-section side top>
                <q-checkbox v-model="check1" :color="check1?'grey-8':'primary'"/>
              </q-item-section>

              <q-item-section>
                <q-item-label :class="$q.dark.isActive ?'dark_text':''">Notifications</q-item-label>
                <q-item-label caption :class="check1?'text-white':''+($q.dark.isActive ?' dark_text':'')" >
                  Notify me about updates to apps or games that I downloaded
                </q-item-label>
              </q-item-section>
            </q-item>

            <q-item tag="label" v-ripple :class="check2?'bg-primary text-white':''">
              <q-item-section side top>
                <q-checkbox v-model="check2" :color="check2?'grey-8':'primary'"/>
              </q-item-section>

              <q-item-section>
                <q-item-label :class="$q.dark.isActive ?'dark_text':''">Sound</q-item-label>
                <q-item-label caption :class="check2?'text-white':''+($q.dark.isActive ?' dark_text':'')">
                  Auto-update apps at any time. Data charges may apply
                </q-item-label>
              </q-item-section>
            </q-item>

            <q-item tag="label" v-ripple :class="check3?'bg-primary text-white':''+($q.dark.isActive ?' dark_text':'')">
              <q-item-section side top>
                <q-checkbox v-model="check3" :color="check3?'grey-8':'primary'"/>
              </q-item-section>

              <q-item-section>
                <q-item-label :class="$q.dark.isActive ?'dark_text':''">Auto-add widgets</q-item-label>
                <q-item-label caption :class="check3?'text-white':''+($q.dark.isActive ?' dark_text':'')">
                  Automatically add home screen widgets when downloads complete
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </q-card-section>

      </q-card>
    </q-dialog>
  </div>
</template>

<script>
export default {
  name: "FullscreenDialog",
  data() {
    return {
      dialog: false,
      check2: false,
      check1: false,
      check3: false,
      maximizedToggle: true
    }
  }
}
</script>
