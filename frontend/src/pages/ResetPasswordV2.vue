<template>
  <div class="bg-white">
    <div class="row" style="height: 100vh">
      <div v-if="!$q.screen.lt.sm" class="col-8 q-pa-lg" style="border-right: 1px solid rgba(0, 0, 0, 0.12);">
        <div style="height: 100%;border-radius: 15px;" class="flex flex-center relative-position">
          <img alt="" style="height: 580px;"
               src="../assets/illustrations/auth-v2-reset-password-illustration-light.png"/>
          <img alt="" style="position: absolute;overflow-clip-margin: content-box;width: 100%;bottom: 0%;left: 0%;height: 35%;"
               src="../assets/illustrations/bg-shape-image-light.png"/>
        </div>
      </div>
      <div class="flex flex-center" :class="$q.screen.lt.sm?'col-12':'col-4'">
        <q-card
          flat class="bg-transparent"
          style="width: 100%"
        >
          <div>
            <q-card-section class="q-px-lg">
              <div class="row q-mt-md ">
                <q-toolbar-title @click="$router.push('/')"
                                 style="color: #566a7f;font-size: 1.60rem;letter-spacing: -.5px;"
                                 class="text-weight-medium cursor-pointer">
              <span class="text-primary">
                <q-avatar size="32px">
                <img alt="" src="https://cdn.quasar.dev/logo-v2/svg/logo.svg"/>
              </q-avatar>
              </span>
                </q-toolbar-title>
              </div>
              <div style="font-size: 21px" class="row q-mt-lg text-grey-8 ">
                Reset Password 🔒️
              </div>
              <div style="color: #697a8d;font-size: 15px" class="text-caption q-mt-xs">for <span
                class="text-weight-medium">john.doe@email.com</span>
              </div>
            </q-card-section>
            <q-card-section>
              <div class="q-px-sm">
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">New Password</q-item-label>
                <q-input dense class="q-py-sm" outlined/>
                <q-item-label class="q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Confirm Password
                </q-item-label>
                <q-input dense class="q-py-sm" outlined/>
              </div>
              <div class="row q-px-sm q-mt-md">
                <q-btn
                  class="full-width text-capitalize"
                  label="Set New Password"
                  to="/"
                  type="button"
                  color="primary"
                />
              </div>
              <div class="q-ma-md text-center text-grey-8">
                <q-btn @click="$router.push('/login_cover')" flat dense class="text-capitalize text-primary"
                       icon="arrow_back_ios" label="Back To Login"/>

              </div>

            </q-card-section>
          </div>
        </q-card>
      </div>

    </div>
  </div>
</template>


<script>
import {defineComponent, ref} from 'vue';

export default defineComponent({
  components: {},
  setup() {
    return {
      remember_me: ref(false)
    }
  },
  methods: {}
})
</script>

<style>
.shadow_custom {
  box-shadow: 0 0.25rem 1.125rem rgba(75, 70, 92, .1) !important;
}

</style>
