<template>
  <div class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="card_style no-shadow" flat>
          <q-card-section class="text-h6 text-center q-mt-md" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            You are not authorized! 🔐
          </q-card-section>

          <q-card-section class="text-center text-h6 q-py-md" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            You do not have permission to view this page using the credentials that you have provided while login.
            Please contact your site administrator.
          </q-card-section>

          <q-card-actions align="center">
            <q-btn color="primary" no-caps label="Back To Home" :class="$q.screen.lt.sm?'q-mt-md':''" class="q-ml-md"
                   padding="xs lg" style="border-radius: 8px" to="/"></q-btn>
          </q-card-actions>
          <q-card-section class="text-center">
            <q-img :src="pages401" alt=""
                   width="170px"/>
          </q-card-section>
        </q-card>
      </div>
    </div>
    <q-img v-if="!$q.dark.isActive" alt="" :src="miscMaskLight" class="absolute-bottom"/>
    <q-img v-if="$q.dark.isActive" alt="" :src="miscMaskDark" class="absolute-bottom"/>
  </div>
</template>

<script>
import {defineComponent} from 'vue'

import pages401 from '../assets/pages/401.png'
import miscMaskDark from '../assets/pages/misc-mask-dark.png'
import miscMaskLight from '../assets/pages/misc-mask-light.png'

export default defineComponent({
  name: 'NotAuthorized',
  components: {},
  data() {
    return {
      email: '',
      pages401,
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
