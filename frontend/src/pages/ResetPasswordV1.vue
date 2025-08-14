<template>
  <div class="">
    <div class="flex flex-center" style="height: 100vh">
      <q-card
        bordered
        class="bg-white no-shadow card_style authentication-inner"
        :style="$q.screen.lt.sm ? 'width:80%;' : 'width:30%;'"
      >
        <div>
          <q-card-section class="q-px-lg">
            <div class="row q-mt-md text-center">
              <q-toolbar-title @click="$router.push('/')"
                               style="color: #566a7f;font-size: 1.60rem;letter-spacing: -.5px;"
                               class="text-weight-medium cursor-pointer">
              <span class="text-primary">
                <q-avatar size="32px">
                <img alt="" src="https://cdn.quasar.dev/logo-v2/svg/logo.svg"/>
              </q-avatar>
              </span>
                <span class="q-pl-sm">Quasar</span>
              </q-toolbar-title>
            </div>
            <div style="font-size: 21px" class="row q-mt-lg text-grey-8 ">
              Reset Password 🔒
            </div>
            <div style="color: #697a8d;font-size: 15px" class="text-caption q-mt-xs">for <span
              class="text-weight-medium">john.doe@email.com</span>
            </div>
          </q-card-section>
          <q-card-section class="q-pt-sm">
            <div class="q-px-sm">
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">New Password</q-item-label>
              <q-input dense class="q-py-sm" outlined/>
              <q-item-label class="q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Confirm Password</q-item-label>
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
              <q-btn @click="$router.push('/login_basic')" flat dense class="text-capitalize text-primary"
                     icon="arrow_back_ios" label="Back To Login"/>
            </div>
          </q-card-section>
        </div>
      </q-card>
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
body {
  background: #f8f7fa !important;
}

.shadow_custom {
  box-shadow: 0 0.25rem 1.125rem rgba(75, 70, 92, .1) !important;
}

.authentication-inner:before {
  width: 238px;
  height: 233px;
  content: " ";
  z-index: -1;
  position: absolute;
  top: -55px;
  left: -40px;
  background-image: url("data:image/svg+xml,%3Csvg width='239' height='234' viewBox='0 0 239 234' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='88.5605' y='0.700195' width='149' height='149' rx='19.5' stroke='%237367F0' stroke-opacity='0.16'/%3E%3Crect x='0.621094' y='33.761' width='200' height='200' rx='10' fill='%237367F0' fill-opacity='0.08'/%3E%3C/svg%3E%0A")
}

.authentication-inner:after {
  width: 180px;
  height: 180px;
  content: " ";
  position: absolute;
  z-index: -1;
  bottom: -30px;
  right: -56px;
  background-image: url("data:image/svg+xml,%3Csvg width='181' height='181' viewBox='0 0 181 181' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='1.30469' y='1.44312' width='178' height='178' rx='19' stroke='%237367F0' stroke-opacity='0.16' stroke-width='2' stroke-dasharray='8 8'/%3E%3Crect x='22.8047' y='22.9431' width='135' height='135' rx='10' fill='%237367F0' fill-opacity='0.08'/%3E%3C/svg%3E")
}
</style>
