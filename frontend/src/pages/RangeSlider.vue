<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="card_style no-shadow q-pa-sm bg-grey-2" bordered>
          <q-card-section class="text-h6 " :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Basic
          </q-card-section>
          <q-card-section class=" subtitle q-py-none"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            The q-range component is a slider component that allows the user to select a value or range of values
          </q-card-section>
          <q-card-section>
            <q-range
              v-model="standard"
              :min="0"
              :max="50"
            />
            <q-range
              v-model="standard"
              :min="0"
              :max="50"
              color="green"
            />
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="card_style no-shadow q-pa-sm bg-grey-2" bordered>
          <q-card-section class="text-h6 " :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Disabled and Read Only
          </q-card-section>
          <q-card-section class=" subtitle q-py-none"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            The q-range component is a slider component that allows the user to select a value or range of values
          </q-card-section>
          <q-card-section>
            <q-range
              v-model="standard"
              :min="0"
              :max="50"
              :disable="true"
            />
            <q-range
              v-model="standard"
              :min="0"
              :max="50"
              color="green"
              readonly
            />
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="card_style no-shadow q-pa-sm bg-grey-2" bordered>
          <q-card-section class="text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Color
          </q-card-section>
          <q-card-section class="subtitle q-py-none"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            The q-range component is a slider component that allows the user to select a value or range of values
          </q-card-section>
          <q-card-section>
            <q-range
              v-model="standard"
              :min="0"
              :max="50"
              color="red"
              track-color="primary"
            />
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="card_style no-shadow q-pa-sm bg-grey-2" bordered>
          <q-card-section class="text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Step with 5
          </q-card-section>
          <q-card-section class="subtitle q-py-none"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            The q-range component is a slider component that allows the user to select a value or range of values
          </q-card-section>
          <q-card-section>
            <q-range
              v-model="standard"
              :min="0"
              :max="150"
              step="5"
              color="primary" label-always
            />
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="card_style no-shadow q-pa-sm bg-grey-2" bordered>
          <q-card-section class="text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Vertical
          </q-card-section>
          <q-card-section class="subtitle q-py-none"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            The q-range component is a slider component that allows the user to select a value or range of values
          </q-card-section>
          <q-card-section class="text-center">
            <q-range
              v-model="standard"
              :min="0"
              :max="150"
              step="5"
              color="primary" label-always vertical
            />
          </q-card-section>
        </q-card>
      </div>
    </div>

  </q-page>
</template>

<script>
import {defineComponent} from 'vue'

export default defineComponent({
  name: 'RangeSlider',
  data() {
    return {
      standard: {
        min: 10,
        max: 35
      }
    }
  }
})
</script>

<style>
.subtitle {
  font-size: 0.9375rem !important;
  font-weight: 400;
  letter-spacing: normal;
  text-transform: none;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
