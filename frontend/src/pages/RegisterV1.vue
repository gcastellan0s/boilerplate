<template>
  <div class="main_bg">
    <div class="flex flex-center q-py-xl q-mt-lg">
      <q-card
        flat
        class="bg-white shadow_custom authentication-inner"
        :style="$q.screen.lt.sm ? 'width:80%;' : 'width:28%;'"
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
            <div style="font-size: 23px" class="row q-mt-lg text-grey-8 text-weight-medium">
              Adventure starts here 🚀
            </div>
            <div style="color: #697a8d;font-size: 15px" class="text-caption q-mt-xs">Make your app management easy and
              fun!
            </div>
          </q-card-section>
          <q-card-section>
            <div class="q-px-sm">
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Username</q-item-label>
              <q-input dense class="q-py-sm" outlined label="Enter your username"/>
              <q-item-label class="q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Email</q-item-label>
              <q-input dense class="q-py-sm" outlined label="Enter your email"/>
              <q-item-label class="q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Password
              </q-item-label>
              <q-input dense class="q-py-sm" type="password" outlined label="Enter password"/>
            </div>
            <div class="q-py-sm q-pa-none text-grey-9">
              <q-checkbox v-model="remember_me"/>
              I agree to <span class="text-primary">privacy policy & terms</span>
            </div>
            <div class="row q-px-sm">
              <q-btn
                class="full-width"
                label="Sign Up"
                to="/"
                type="button"
                color="primary"
              />
            </div>
            <div class="q-ma-md text-center text-grey-8">
              Already have an account?
              <q-btn @click="$router.push('/register_v2')" flat dense class="text-capitalize text-primary"
                     label="Sign in instead"/>
            </div>
            <div class="divider my-4">
              <div class="divider-text text-grey-8">or</div>
            </div>
            <div class="text-center q-pb-md q-pt-sm">
              <q-avatar
                size="38px" square class="rounded-borders"
                style="background: #e0e4ef"
              >
                <Icon icon="tabler:brand-facebook-filled" alt="Avatar"/>
              </q-avatar>
              <q-avatar
                size="38px" square class="rounded-borders q-ml-md"
                style="background: #fae2df"
              >
                <Icon icon="tabler:brand-google" alt="Avatar"/>
              </q-avatar>
              <q-avatar
                size="38px" square class="rounded-borders q-ml-md"
                style="background: #dbf0fd"
              >
                <Icon icon="tabler:brand-twitter-filled" alt="Avatar"/>
              </q-avatar>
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

.divider {
  display: block;
  text-align: center;
  margin: 1rem 0;
  overflow: hidden;
  white-space: nowrap
}

.divider .divider-text {
  position: relative;
  display: inline-block;
  font-size: .8rem;
  padding: 0rem 1rem
}

.divider .divider-text i {
  font-size: 1.25rem
}

.divider .divider-text:before, .divider .divider-text:after {
  content: "";
  position: absolute;
  top: 50%;
  width: 100vw;
  border-top: 1px solid rgba(75, 70, 92, .2)
}

.divider .divider-text:before {
  right: 100%
}

.divider .divider-text:after {
  left: 100%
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
