<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Location</div>
            <div class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Locations
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn text-color="primary" color="primary" label="Tooltip On End"
                   class="card_style no-shadow bg-light-blue-1"
                   no-caps>
              <q-tooltip anchor="center right" self="center left" :offset="[10, 10]">
                End Tooltip
              </q-tooltip>
            </q-btn>
            <q-btn text-color="primary" color="primary" label="Tooltip On Start"
                   class="card_style no-shadow bg-light-blue-1"
                   no-caps>
              <q-tooltip anchor="center left" self="center right" :offset="[10, 10]">
                Start Tooltip
              </q-tooltip>
            </q-btn>
            <q-btn text-color="primary" color="primary" label="Tooltip On Start"
                   class="card_style no-shadow bg-light-blue-1"
                   no-caps>
              <q-tooltip anchor="top middle" self="bottom middle" :offset="[10, 10]">
                Top Tooltip
              </q-tooltip>
            </q-btn>
            <q-btn text-color="primary" color="primary" label="Tooltip On  Bottom"
                   class="card_style no-shadow bg-light-blue-1"
                   no-caps>
              <q-tooltip anchor="bottom middle" self="top middle" :offset="[10, 10]">
                Bottom Tooltip
              </q-tooltip>
            </q-btn>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Events</div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn text-color="primary" color="primary" label="Open On Click" @click="showing=!showing"
                   class="card_style no-shadow"
                   no-caps outline>
              <q-tooltip v-if="showing" v-model="showing" anchor="bottom middle" self="top middle" :offset="[10, 10]">
                Open On Click
              </q-tooltip>
            </q-btn>
            <q-btn text-color="primary" color="primary" label="Open On Hover" @mouseover="hover_btn=true"
                   @mouseout="hover_btn=false"
                   class="card_style no-shadow"
                   no-caps outline>
              <q-tooltip v-if="hover_btn" v-model="hover_btn" anchor="bottom middle" self="top middle"
                         :offset="[10, 10]">
                Open On Hover
              </q-tooltip>
            </q-btn>
            <q-btn text-color="primary" color="primary" label="Open On Hover" @mouseover="hover_btn2=true"
                   @mouseout="hover_btn2=false" @mouseenter="hover_btn2=true"
                   class="card_style no-shadow"
                   no-caps outline>
              <q-tooltip v-if="hover_btn2" v-model="hover_btn2" anchor="bottom middle" self="top middle"
                         :offset="[10, 10]">
                Open On Hover + Focus
              </q-tooltip>
            </q-btn>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Delay</div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn text-color="white" color="primary" label="Open Delay On Hover"
                   class="card_style no-shadow"
                   no-caps>
              <q-tooltip :delay="1000" anchor="bottom middle" self="top middle" :offset="[10, 10]">
                One Second Delay
              </q-tooltip>
            </q-btn>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Transition</div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn text-color="white" color="primary" label="Scale Transition"
                   class="card_style no-shadow"
                   no-caps>
              <q-tooltip transition-show="scale" transition-hide="scale" anchor="bottom middle"
                         self="top middle" :offset="[10, 10]">
                Scale Transition
              </q-tooltip>
            </q-btn>
            <q-btn text-color="white" color="primary" label="Slide X Transition"
                   class="card_style no-shadow"
                   no-caps>
              <q-tooltip transition-show="slide-right" transition-hide="slide-left" anchor="bottom middle"
                         self="top middle" :offset="[10, 10]">
                Slide X Transition
              </q-tooltip>
            </q-btn>
            <q-btn text-color="white" color="primary" label="Slide Y Transition"
                   class="card_style no-shadow"
                   no-caps>
              <q-tooltip transition-show="jump-down" transition-hide="jump-up" anchor="bottom middle"
                         self="top middle" :offset="[10, 10]">
                Slide Y Transition
              </q-tooltip>
            </q-btn>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Tooltip on Various Elements
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-sm">
            <q-btn text-color="white" color="primary" label="Bottom"
                   class="card_style no-shadow"
                   no-caps>
              <q-tooltip anchor="bottom middle"
                         self="top middle" :offset="[10, 10]">
                Tooltip
              </q-tooltip>
            </q-btn>
            <q-avatar size="35px">
              <img alt="" :src="avatar1"/>
              <q-tooltip anchor="bottom middle"
                         self="top middle" :offset="[10, 10]">
                Tooltip
              </q-tooltip>
            </q-avatar>
            <q-avatar size="45px">
              <Icon icon="tabler-user"/>
              <q-tooltip anchor="bottom middle"
                         self="top middle" :offset="[10, 10]">
                Tooltip
              </q-tooltip>
            </q-avatar>


          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import avatar1 from '../assets/avatars/avatar-1.png'

export default {
  name: "Tooltip",
  data() {
    return {
      showing: false,
      hover_btn: false,
      hover_btn2: false,
      avatar1
    }
  }
}
</script>
