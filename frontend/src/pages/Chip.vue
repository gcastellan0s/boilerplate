<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
          </q-card-section>
          <q-card-section class="q-gutter-lg">
            <div>
              <q-chip icon="event">
                Add to calendar
              </q-chip>
              <q-chip icon="bookmark">
                Bookmark
              </q-chip>
              <q-chip icon="alarm" label="Set alarm">
                Set alarm
              </q-chip>
              <q-chip class="glossy" icon="directions">
                Get directions
              </q-chip>
            </div>
            <div>
              <q-chip color="primary" text-color="white" icon="event">
                Add to calendar
              </q-chip>
              <q-chip color="teal" text-color="white" icon="bookmark">
                Bookmark
              </q-chip>
              <q-chip class="glossy" color="orange" text-color="white" icon-right="star">
                Star
              </q-chip>
              <q-chip color="red" text-color="white" icon="alarm" label="Set alarm">
                Set alarm
              </q-chip>
              <q-chip color="deep-orange" text-color="white" icon="directions">
                Get directions
              </q-chip>
              <q-chip>
                <q-avatar icon="bookmark" color="red" text-color="white"/>
                Bookmark
              </q-chip>
              <q-chip>
                <q-avatar color="red" text-color="white">
                  50
                </q-avatar>
                Emails
              </q-chip>
              <q-chip>
                <q-avatar>
                  <img alt="" src="https://cdn.quasar.dev/img/avatar5.jpg">
                </q-avatar>
                John
              </q-chip>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">With dense mode</div>
          </q-card-section>
          <q-card-section class="q-gutter-lg">
            <div>
              <q-chip icon="event" dense>
                Add to calendar
              </q-chip>
              <q-chip icon="bookmark" dense>
                Bookmark
              </q-chip>
              <q-chip icon="alarm" label="Set alarm" dense>
                Set alarm
              </q-chip>
              <q-chip class="glossy" icon="directions" dense>
                Get directions
              </q-chip>
            </div>
            <div>
              <q-chip color="primary" text-color="white" icon="event" dense>
                Add to calendar
              </q-chip>
              <q-chip color="teal" text-color="white" icon="bookmark" dense>
                Bookmark
              </q-chip>
              <q-chip class="glossy" color="orange" text-color="white" icon-right="star" dense>
                Star
              </q-chip>
              <q-chip color="red" text-color="white" icon="alarm" label="Set alarm" dense>
                Set alarm
              </q-chip>
              <q-chip color="deep-orange" text-color="white" icon="directions" dense>
                Get directions
              </q-chip>
              <q-chip dense>
                <q-avatar icon="bookmark" color="red" text-color="white"/>
                Bookmark
              </q-chip>
              <q-chip dense>
                <q-avatar color="red" text-color="white">
                  50
                </q-avatar>
                Emails
              </q-chip>
              <q-chip dense>
                <q-avatar>
                  <img alt="" src="https://cdn.quasar.dev/img/avatar5.jpg">
                </q-avatar>
                John
              </q-chip>
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Outline mode</div>
          </q-card-section>
          <q-card-section class="q-gutter-lg">
            <div>
              <q-chip icon="event" outline>
                Add to calendar
              </q-chip>
              <q-chip icon="bookmark" outline>
                Bookmark
              </q-chip>
              <q-chip icon="alarm" label="Set alarm" outline>
                Set alarm
              </q-chip>
              <q-chip class="glossy" icon="directions" outline>
                Get directions
              </q-chip>
            </div>
            <div>
              <q-chip color="primary" text-color="white" icon="event" outline>
                Add to calendar
              </q-chip>
              <q-chip color="teal" text-color="white" icon="bookmark" outline>
                Bookmark
              </q-chip>
              <q-chip class="glossy" color="orange" text-color="white" icon-right="star" outline>
                Star
              </q-chip>
              <q-chip color="red" text-color="white" icon="alarm" label="Set alarm" outline>
                Set alarm
              </q-chip>
              <q-chip color="deep-orange" text-color="white" icon="directions" outline>
                Get directions
              </q-chip>
              <q-chip outline>
                <q-avatar icon="bookmark" color="red" text-color="white"/>
                Bookmark
              </q-chip>
              <q-chip outline>
                <q-avatar color="red" text-color="white">
                  50
                </q-avatar>
                Emails
              </q-chip>
              <q-chip outline>
                <q-avatar>
                  <img alt="" src="https://cdn.quasar.dev/img/avatar5.jpg">
                </q-avatar>
                John
              </q-chip>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Removeable chips</div>
          </q-card-section>
          <q-card-section class="q-gutter-lg">
            <div class="q-gutter-xs">
              <q-chip removable v-model="icecream" @remove="log('Icecream')" color="primary" text-color="white"
                      icon="cake">
                Ice cream
              </q-chip>
              <q-chip removable v-model="eclair" @remove="log('Icecream')" color="teal" text-color="white" icon="cake">
                Eclair
              </q-chip>
              <q-chip removable v-model="cupcake" @remove="log('Icecream')" color="orange" text-color="white"
                      icon="cake">
                Cupcake
              </q-chip>
              <q-chip disable removable v-model="gingerbread" @remove="log('Icecream')" color="red" text-color="white"
                      icon="cake">
                Gingerbread (disable)
              </q-chip>
            </div>

            <q-btn color="primary" label="Reset" @click="onResetClick" class="q-mt-sm"/>

          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Removeable chips</div>
          </q-card-section>
          <q-card-section class="q-gutter-lg">
            <div class="q-gutter-xs row" style="max-width: 300px" :class="{ 'truncate-chip-labels': truncate }">
              <q-chip
                removable
                v-model="vanilla"
                color="primary"
                text-color="white"
                icon="cake"
                :label="vanillaLabel"
                :title="vanillaLabel"
              />
              <q-chip
                removable
                v-model="chocolate"
                color="teal"
                text-color="white"
                icon="cake"
                :label="chocolateLabel"
              >
                <q-tooltip>{{ chocolateLabel }}</q-tooltip>
              </q-chip>
              <q-chip
                removable
                v-model="strawberry"
                color="orange"
                text-color="white"
                icon="cake"
              >
                <div class="ellipsis">
                  {{ strawberryLabel }}
                  <q-tooltip>{{ strawberryLabel }}</q-tooltip>
                </div>
              </q-chip>
              <q-chip
                removable
                v-model="cookies"
                color="red"
                text-color="white"
              >
                <q-avatar>
                  <img alt="" src="https://cdn.quasar.dev/img/boy-avatar.png">
                </q-avatar>
                <div class="ellipsis">
                  {{ cookiesLabel }}
                  <q-tooltip>{{ cookiesLabel }}</q-tooltip>
                </div>
              </q-chip>
            </div>

            <div class="row items-center q-mt-sm">
              <q-btn color="primary" label="Reset" @click="onResetClick" class="q-mr-sm"/>
              <q-toggle v-model="truncate" label="Truncate labels"/>
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Selected</div>
          </q-card-section>
          <q-card-section class="q-gutter-lg">
            <div class="q-pa-md">
              <div class="q-gutter-xs">
                <q-chip v-model:selected="desert.Icecream" color="primary" text-color="white" icon="cake">
                  Ice cream
                </q-chip>
                <q-chip v-model:selected="desert.Eclair" color="teal" text-color="white" icon="cake">
                  Eclair
                </q-chip>
                <q-chip v-model:selected="desert.Cupcake" color="orange" text-color="white" icon="cake">
                  Cupcake
                </q-chip>
                <q-chip v-model:selected="desert.Gingerbread" color="red" text-color="white" icon="cake">
                  Gingerbread
                </q-chip>
              </div>

              <div class="q-mt-sm">
                Your pick: {{ selection }}
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import {ref, computed, reactive} from 'vue'

export default {
  name: "Chip",
  setup() {
    const icecream = ref(true)
    const eclair = ref(true)
    const cupcake = ref(true)
    const gingerbread = ref(true)
    const vanilla = ref(true)
    const chocolate = ref(true)
    const strawberry = ref(true)
    const cookies = ref(true)
    const desert = reactive({
      Icecream: false,
      Eclair: true,
      Cupcake: false,
      Gingerbread: false
    })
    return {
      desert,
      selection: computed(() => {
        return Object.keys(desert)
          .filter(type => desert[type] === true)
          .join(', ')
      }),
      icecream,
      eclair,
      cupcake,
      gingerbread,
      truncate: ref(true),

      vanilla,
      chocolate,
      strawberry,
      cookies,

      vanillaLabel: 'I want vanilla flavoured ice cream',
      chocolateLabel: 'I want chocolate flavoured ice cream',
      strawberryLabel: 'I want strawberry flavoured ice cream',
      cookiesLabel: 'I want cookies flavoured ice cream',
      onResetClick() {
        icecream.value = true
        eclair.value = true
        cupcake.value = true
        gingerbread.value = true
        vanilla.value = true
        chocolate.value = true
        strawberry.value = true
        cookies.value = true
      },

      log(desert) {
        // console.log(`${desert} has been removed`)
      }
    }
  }
}
</script>

<style scoped>

.truncate-chip-labels > .q-chip {
  max-width: 140px
}
</style>
