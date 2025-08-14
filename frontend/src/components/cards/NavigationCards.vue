<template>
  <div class="row q-col-gutter-lg">
    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style fit" bordered>
        <q-card-section class="q-pa-none">
          <q-tabs
            v-model="tab"
            align="justify"
            :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
            active-color="primary"
            :breakpoint="0"
            style="border-bottom: 1px solid lightgrey;"
          >
            <q-tab class="text-capitalize" name="Item One" label="Item One"/>
            <q-tab class="text-capitalize" name="Item Two" label="Item Two"/>
            <q-tab class="text-capitalize" name="Item Three" label="Item Three"/>
          </q-tabs>
          <q-tab-panels class="q-px-md" v-model="tab" animated>
            <q-tab-panel name="Item One" class="q-pa-none">
              <NavigationCard2/>
            </q-tab-panel>
            <q-tab-panel name="Item Two" class="q-pa-none">
              <NavigationCard2/>
            </q-tab-panel>
            <q-tab-panel name="Item Three" class="q-pa-none">
              <NavigationCard2/>
            </q-tab-panel>
          </q-tab-panels>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style fit" bordered>
        <q-card-section class="q-pa-none">
          <q-tabs
            v-model="tab2"
            align="justify"
            :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
            active-color="primary"
            :breakpoint="0"
            style="border-bottom: 1px solid lightgrey;"
          >
            <q-tab class="text-capitalize" name="Item One" label="Item One"/>
            <q-tab class="text-capitalize" name="Item Two" label="Item Two"/>
            <q-tab class="text-capitalize" name="Item Three" label="Item Three"/>
          </q-tabs>
          <q-tab-panels class="q-px-md" v-model="tab2" animated>
            <q-tab-panel name="Item One" class="q-pa-none">
              <NavigationCard/>
            </q-tab-panel>
            <q-tab-panel name="Item Two" class="q-pa-none">
              <NavigationCard/>
            </q-tab-panel>
            <q-tab-panel name="Item Three" class="q-pa-none">
              <NavigationCard/>
            </q-tab-panel>
          </q-tab-panels>
        </q-card-section>
      </q-card>
    </div>

  </div>
</template>

<script>
import NavigationCard from "components/cards/Navigation/NavigationCard.vue";
import NavigationCard2 from "components/cards/Navigation/NavigationCard2.vue";

export default {
  name: "NavidationCards",
  components: {NavigationCard2, NavigationCard},
  data() {
    return {
      tab: 'Item One',
      tab2: 'Item One'
    }
  }
}
</script>

<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}

</style>
