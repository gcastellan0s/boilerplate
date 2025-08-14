<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row">
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12 q-mb-md">
        <div>
          <UserProfile/>
        </div>
        <div class="q-mt-lg">
          <UserProfileProgress/>
        </div>
      </div>
      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12 q-px-lg">
        <div class="col-12">
          <q-btn-toggle
            v-model="secondModel"
            spread
            class="my-custom-toggle"
            no-caps
            unelevated
            toggle-color="primary"
            color="transparent"
            :text-color="$q.dark.isActive ? 'dark_text' : 'grey-7'"
            :class="$q.dark.isActive ? 'dark_text' : ''"
            :options="[
          {value: 'account', slot: 'account'},
          {value: 'security', slot: 'security'},
          {value: 'billingplan', slot: 'billingplan'},
          {value: 'notification', slot: 'notification'},
          {value: 'connections', slot: 'connections'}
        ]"
          >
            <template v-slot:account>
              <div class="row no-wrap text-body2">
                <Icon icon="tabler:user-check" class="q-mr-sm q-mt-xs" alt="Avatar"/>
                Account
              </div>
            </template>
            <template v-slot:security>
              <div class="row no-wrap text-body2">
                <Icon icon="tabler:lock" class="q-mr-sm q-mt-xs" alt="Avatar"/>
                Security
              </div>
            </template>
            <template v-slot:billingplan>
              <div class="row no-wrap text-body2">
                <Icon icon="tabler:currency-dollar" class="q-mr-sm q-mt-xs" alt="Avatar"/>
                Billing & Plan
              </div>
            </template>
            <template v-slot:notification>
              <div class="row no-wrap text-body2">
                <Icon icon="tabler:bell" class="q-mr-sm q-mt-xs" alt="Avatar"/>
                Notification
              </div>
            </template>
            <template v-slot:connections>
              <div class="row no-wrap text-body2">
                <Icon icon="tabler:link" class="q-mr-sm q-mt-xs" alt="Avatar"/>
                Connections
              </div>
            </template>
          </q-btn-toggle>
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'account'">
          <UserAccountTab />
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'account'">
          <UserActivityTimeline />
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'account'">
          <UserInvoices />
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'security'">
          <UserCurrentPassword />
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'security'">
          <UserTwoStepVerification />
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'security'">
          <UserRecentDevices />
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'billingplan'">
          <UserCurrentPlan />
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'billingplan'">
          <UserPaymentMethods />
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'billingplan'">
          <UserBillingAddress />
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'connections'">
          <UserConnectedAccounts />
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'notification'">
          <UserNotifications />
        </div>
        <div class="col-12 q-mt-lg" v-if="secondModel === 'connections'">
          <UserSocialAccounts />
        </div>
      </div>
    </div>
  </q-page>
</template>
<script>
import {ref, defineComponent} from 'vue'
import UserProfile from "components/cards/User/UserProfile.vue";
import UserProfileProgress from "components/cards/User/UserProfileProgress.vue";
import UserAccountTab from "components/cards/User/UserAccountTab.vue";
import UserActivityTimeline from "components/cards/User/UserActivityTimeline.vue";
import UserConnectedAccounts from "components/cards/User/UserConnectedAccounts.vue";
import UserSocialAccounts from "components/cards/User/UserSocialAccounts.vue";
import UserNotifications from "components/cards/User/UserNotifications.vue";
import UserCurrentPlan from "components/cards/User/UserCurrentPlan.vue";
import UserBillingAddress from "components/cards/User/UserBillingAddress.vue";
import UserPaymentMethods from "components/cards/User/UserPaymentMethods.vue";
import UserCurrentPassword from "components/cards/User/UserCurrentPassword.vue";
import UserTwoStepVerification from "components/cards/User/UserTwoStepVerification.vue";
import UserRecentDevices from "components/cards/User/UserRecentDevices.vue";
import UserInvoices from "components/cards/User/UserInvoices.vue";

export default defineComponent({
  name: 'UserView',
  components: {
    UserInvoices,
    UserTwoStepVerification,
    UserProfile,
    UserProfileProgress,
    UserAccountTab,
    UserActivityTimeline,
    UserConnectedAccounts,
    UserSocialAccounts,
    UserNotifications,
    UserCurrentPlan,
    UserBillingAddress,
    UserPaymentMethods,
    UserCurrentPassword,
    UserRecentDevices
  },
  data() {
    return {
      secondModel: ref('account')
    }
  }
})
</script>

<style>
.subtitle {
  font-size: 1.375rem !important;
  font-weight: 500;
  line-height: 1.875rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
