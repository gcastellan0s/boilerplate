<template>
  <div class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="card_style no-shadow" flat>
          <q-card-section class="text-h6 text-center" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            We are launching soon 🚀
          </q-card-section>

          <q-card-section class="text-center text-h6 q-py-none" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Our website is opening soon. Please register to get notified when it's ready!
          </q-card-section>

          <q-card-actions align="center">
            <q-input outlined dense v-model="email" label="Enter your email" style="width: 300px"></q-input>
            <q-btn color="primary" no-caps label="Notify" :class="$q.screen.lt.sm?'q-mt-md':''" class="q-ml-md"
                   padding="xs lg" style="border-radius: 8px"></q-btn>
          </q-card-actions>
          <q-card-section class="text-center">
            <q-img :src="miscComingSoon" alt=""
                   width="263px"/>
          </q-card-section>
        </q-card>
      </div>
    </div>
    <q-img v-if="!$q.dark.isActive" :src="miscMaskLight" class="absolute-bottom" alt=""/>
    <q-img v-if="$q.dark.isActive" :src="miscMaskDark" class="absolute-bottom" alt=""/>
  </div>
</template>

<script>
import {defineComponent} from 'vue'
import miscComingSoon from '../assets/pages/misc-coming-soon.png'
import miscMaskDark from '../assets/pages/misc-mask-dark.png'
import miscMaskLight from '../assets/pages/misc-mask-light.png'

export default defineComponent({
  name: 'ComingSoon',
  components: {},
  data() {
    return {
      email: '',
      miscComingSoon,
      miscMaskLight,
      miscMaskDark
    }
  }
})
</script>

<style>
.subtitle {
  font-size: 0.9375rem !important;
  font-weight: 400;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
