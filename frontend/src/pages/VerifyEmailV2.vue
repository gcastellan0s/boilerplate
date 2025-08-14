<template>
  <div class="main_bg">
    <div class="row" style="height: 100vh">
      <div v-if="!$q.screen.lt.sm" class="col-8 q-pa-lg">
        <div style="background: #f8f7fa;height: 100%;border-radius: 15px" class="flex flex-center relative-position">
          <img style="height: 450px;"
               alt="" src="../assets/illustrations/auth-v2-verify-email-illustration-light.png"/>
          <img style="position: absolute;overflow-clip-margin: content-box;width: 100%;bottom: 0%;left: 0%;height: 35%;"
               alt="" src="../assets/illustrations/bg-shape-image-light.png"/>
        </div>
      </div>
      <div class="flex flex-center" :class="$q.screen.lt.sm?'col-12':'col-4'">
        <q-card
          flat
          class=""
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
                Verify your email ✉️
              </div>
              <div style="color: #697a8d;font-size: 15px" class="text-caption q-mt-xs">Account activation link sent to
                your email address: hello@example.com Please follow the link inside to continue.
              </div>
            </q-card-section>
            <q-card-section>
              <div class="row q-px-sm">
                <q-btn
                  class="full-width text-capitalize"
                  label="Skip For Now"
                  to="/"
                  type="button"
                  color="primary"
                />
              </div>
              <div class="q-ma-md text-center text-grey-8">
                Didn't get the mail?
                <q-btn flat dense class="text-capitalize text-primary"
                       label="Resend"/>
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
})
</script>

<style>
.shadow_custom {
  box-shadow: 0 0.25rem 1.125rem rgba(75, 70, 92, .1) !important;
}

</style>
