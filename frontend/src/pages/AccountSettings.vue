<template>
  <q-page class="q-pa-lg q-mt-md">
    <q-btn-toggle
      v-model="secondModel"
      class="my-custom-toggle"
      no-caps :size="$q.screen.lt.sm?'xs':''"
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
        <div class="row no-wrap q-pr-md">
          <Icon style="font-size: 20px" class="q-mr-sm" icon="tabler-users"/>
          Account
        </div>
      </template>
      <template v-slot:security>
        <div class="row no-wrap q-pr-md">
          <Icon style="font-size: 20px" class="q-mr-sm" icon="tabler-lock"/>
          Security
        </div>
      </template>
      <template v-slot:billingplan>
        <div class="row no-wrap q-pr-md">
          <Icon style="font-size: 20px" class="q-mr-sm" icon="tabler:currency-dollar"/>
          Billing & Plan
        </div>
      </template>
      <template v-slot:notification>
        <div class="row no-wrap q-pr-md">
          <Icon style="font-size: 20px" class="q-mr-sm" icon="tabler-bell"/>
          Notification
        </div>
      </template>
      <template v-slot:connections>
        <div class="row no-wrap q-pr-md">
          <Icon style="font-size: 20px" class="q-mr-sm" icon="tabler-link"/>
          Connections
        </div>
      </template>
    </q-btn-toggle>

    <div class="q-mt-md" v-if="secondModel==='account'">
      <Account/>
    </div>
    <div class="q-mt-md" v-if="secondModel==='security'">
      <q-card class="no-shadow card_style q-mt-md" bordered>
        <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          Change Password
        </q-card-section>
        <q-card-section>

          <div class="row">
            <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Current Password</q-item-label>
                  <q-item-label>
                    <q-input type="password" v-model="password.curreny_password" outlined dense></q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
            </div>
            <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">New Password</q-item-label>
                  <q-item-label>
                    <q-input type="password" v-model="password.new_password" outlined dense></q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Confirm Password</q-item-label>
                  <q-item-label>
                    <q-input type="password" v-model="password.confirm_password" outlined dense></q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-md-12 col-lg-12 col-xs-12 col-sm-12">
              <div class="text-h6 q-pl-xs q-pt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Password
                Requirements:
              </div>
              <q-item dense>
                <q-item-section side>
                  <q-avatar size="8px" color="grey-8" class="q-pl-none q-ml-none">
                    <Icon icon="tabler:circle_filled"></Icon>
                  </q-avatar>
                </q-item-section>
                <q-item-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  Minimum 8 characters long - the more, the better
                </q-item-section>
              </q-item>
              <q-item dense>
                <q-item-section side>
                  <q-avatar size="8px" color="grey-8" class="q-pl-none q-ml-none">
                    <Icon icon="tabler:circle_filled"></Icon>
                  </q-avatar>
                </q-item-section>
                <q-item-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  At least one lowercase character
                </q-item-section>
              </q-item>
              <q-item dense>
                <q-item-section side>
                  <q-avatar size="8px" color="grey-8" class="q-pl-none q-ml-none">
                    <Icon icon="tabler:circle_filled"></Icon>
                  </q-avatar>
                </q-item-section>
                <q-item-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  At least one number, symbol, or whitespace character
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card-section>
      </q-card>


      <q-card class="no-shadow card_style q-mt-md" bordered>
        <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          Two-steps verification
        </q-card-section>
        <q-card-section class="text-subtitle1 q-py-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          Two factor authentication is not enabled yet.
        </q-card-section>
        <q-card-section class="q-py-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          <div>Two-factor authentication adds an additional layer of security to your account by</div>
          <div>requiring more than just a password to log in. <a href="#" style="text-decoration: none">Learn more.</a>
          </div>
        </q-card-section>
        <q-card-actions class="q-ml-sm q-mb-md" align="left">
          <q-btn class="card_style" color="primary" padding="sm lg" no-caps label="Enable 2FA"/>
        </q-card-actions>
      </q-card>

      <q-card class="no-shadow card_style q-mt-md" bordered>
        <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          Create an API key
        </q-card-section>
        <q-card-section class="q-pa-none">
          <div class="row">
            <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Choose the API key type you want
                    to create
                  </q-item-label>
                  <q-item-label>
                    <q-select style="margin: auto;" color="primary" label-color="primary" outlined dense
                              v-model="api_key"
                              :options="['Full Control', 'Modify', 'Read & Execute', 'List Folder Contents', 'Read Only', 'Read & Write']"/>
                  </q-item-label>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    Name the API key
                  </q-item-label>
                  <q-item-label>
                    <q-input v-model="api_key_name" outlined dense></q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </q-card-section>
        <q-card-actions class="q-ml-sm q-mb-md" align="left">
          <q-btn class="card_style" color="primary" padding="sm lg" no-caps label="Create Key"/>
        </q-card-actions>
      </q-card>

      <q-card class="no-shadow card_style q-mt-md" bordered>
        <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          API Key List & Access
        </q-card-section>
        <q-card-section class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          An API key is a simple encrypted string that identifies an application without any principal. They are useful
          for accessing public data anonymously, and are used to associate API requests with your project for quota and
          billing.
        </q-card-section>
        <q-card-section class="q-pt-none">
          <template v-for="key in key_data">
            <q-card class="no-shadow card_style bg-grey-3 q-mt-md" bordered>
              <q-card-section class="text-h6 row q-pb-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                <div class="col-12">
                  {{ key.name }}
                  <q-chip
                    size="34" rounded :color="$q.dark.isActive ?'light-blue-9':'light-blue-2'" text-color="primary"
                  >
                    {{ key.permission }}
                  </q-chip>
                  <q-icon name="more_vert" class="q-ml-sm float-right" color="grey-8"/>
                </div>
              </q-card-section>
              <q-card-section class="q-py-none text-weight-bolder"
                              :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                {{ key.key }}
              </q-card-section>
              <q-card-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                {{ key.createdOn }}
              </q-card-section>
            </q-card>
          </template>
        </q-card-section>
      </q-card>
      <UserRecentDevices class="q-mt-md"/>
    </div>
    <div class="q-mt-md" v-if="secondModel==='connections'">
      <div class="row q-col-gutter-lg">
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <UserSocialAccounts/>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <UserConnectedAccounts/>
        </div>
      </div>
    </div>
    <div class="q-mt-md" v-if="secondModel==='billingplan'">
      <UserCurrentPlan/>

      <BillingAddress/>

      <InvoiceTable class="q-mt-md"/>

    </div>
    <div class="q-mt-md" v-if="secondModel==='notification'">
      <UserNotifications title="Recent Devices"
                         subtitle="We need permission from your browser to show notifications. Request Permission"/>

      <q-card class="no-shadow card_style q-mt-md" bordered>
        <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          When should we send you notifications?
        </q-card-section>
        <q-card-section class="row">
          <q-select class="col-6" v-model="notification" :options="['Only when I\'m online', 'Anytime']" outlined
                    dense/>
        </q-card-section>
        <q-card-actions class="q-ml-sm q-mb-md" align="left">
          <q-btn class="card_style" color="primary" padding="sm lg" no-caps label="Save Changes"/>
          <q-btn class="q-ml-lg card_style" text-color="grey-8" color="grey-4" padding="sm lg" no-caps label="Reset"/>
        </q-card-actions>
      </q-card>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'

import avatar1 from '../assets/avatars/avatar-14.png'
import UserSocialAccounts from "components/cards/User/UserSocialAccounts.vue";
import UserConnectedAccounts from "components/cards/User/UserConnectedAccounts.vue";
import UserNotifications from "components/cards/User/UserNotifications.vue";
import UserCurrentPlan from "components/cards/User/UserCurrentPlan.vue";
import Account from "components/cards/Account/Account.vue";
import UserRecentDevices from "components/cards/User/UserRecentDevices.vue";
import BillingAddress from "components/cards/Account/BillingAddress.vue";
import InvoiceTable from "components/cards/Invoice/InvoiceTable.vue";

export default defineComponent({
  name: 'AccountSettings',
  components: {
    InvoiceTable,
    BillingAddress,
    UserRecentDevices, Account, UserCurrentPlan, UserNotifications, UserConnectedAccounts, UserSocialAccounts
  },
  data() {
    return {
      secondModel: 'account',
      avatar1,
      notification: '',
      api_key: '',
      api_key_name: '',
      password: {},
      key_data: [
        {
          name: 'Server Key 1',
          key: '23eaf7f0-f4f7-495e-8b86-fad3261282ac',
          createdOn: '28 Apr 2021, 18:20 GTM+4:10',
          permission: 'Full Access',
        },
        {
          name: 'Server Key 2',
          key: 'bb98e571-a2e2-4de8-90a9-2e231b5e99',
          createdOn: '12 Feb 2021, 10:30 GTM+2:30',
          permission: 'Read Only',
        },
        {
          name: 'Server Key 3',
          key: '2e915e59-3105-47f2-8838-6e46bf83b711',
          createdOn: '28 Dec 2020, 12:21 GTM+4:10',
          permission: 'Full Access',
        },
      ]
    }
  }
})
</script>

<style>
.subtitle {
  font-size: 0.875rem !important;
  font-weight: 500;
  line-height: 1.875rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}

.title {
  font-size: 1.2125rem;
  line-height: 1.25rem;
}
</style>
