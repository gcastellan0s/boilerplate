<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
          </q-card-section>
          <q-card-section class="q-gutter-md">
            <q-avatar color="red" text-color="white" icon="directions"/>
            <q-avatar color="primary" text-color="white">J</q-avatar>
            <q-avatar size="100px" font-size="52px" color="teal" text-color="white" icon="directions"/>
            <q-avatar size="24px" color="orange">J</q-avatar>
            <q-avatar>
              <img alt="" src="https://cdn.quasar.dev/img/avatar.png">
            </q-avatar>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Sizes
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-md">
            <q-avatar
              v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']"
              :key="size"
              :size="size"
              color="primary"
              text-color="white"
              icon="directions"
            />
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered style="height: 150px !important;">
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Group
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm q-pl-md">
            <q-avatar
              v-for="(item,index) in avatars"
              :key="index"
              size="40px"
              class="overlapping q-ml-md"
              :style="`left: ${index * 30}px`"
            >
              <img alt="" :src="item">
            </q-avatar>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered style="height: 150px !important;">
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Images
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm q-pl-md">
            <q-avatar
              v-for="(item,index) in avatars"
              :key="index"
              size="40px"
            >
              <img alt="" :src="item">
            </q-avatar>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Colors
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-md">
            <q-avatar
              v-for="color in ['primary', 'secondary', 'info', 'positive', 'negative']"
              :key="color"
              :color="color"
              text-color="white"
              class="text-uppercase"
            >
              {{ color.substring(0, 2) }}
            </q-avatar>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Icons
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-md">
            <q-avatar
              v-for="icon in ['home', 'cloud', 'notifications', 'person', 'chat']"
              :key="icon"
              color="primary"
              text-color="white"
              :icon="icon"
            />
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>

import avatar1 from '../assets/avatars/avatar-1.png'
import avatar2 from '../assets/avatars/avatar-2.png'
import avatar3 from '../assets/avatars/avatar-3.png'
import avatar4 from '../assets/avatars/avatar-4.png'
import avatar5 from '../assets/avatars/avatar-5.png'
import avatar6 from '../assets/avatars/avatar-6.png'

export default {
  name: "Alert",
  data() {
    return {
      avatars: [
        avatar1,
        avatar2,
        avatar3,
        avatar4,
        avatar5,
        avatar6
      ]
    }
  },
}
</script>

<style scoped>
.overlapping {
  border: 2px solid white;
  position: absolute;
}
</style>
