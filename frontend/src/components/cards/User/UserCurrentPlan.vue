<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-weight-medium title">Current Plan</div>
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pt-none q-pb-sm q-px-sm">
      <div class="row">
        <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
          <q-list class="rounded-borders">
            <q-item class="q-pt-none">
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                  Your Current Plan is Basic
                  <div class="text-grey-7 text-caption">A simple start for everyone</div>
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                  Active until Dec 09, 2021
                  <div class="text-grey-7 text-caption">We will send you a notification upon Subscription expiration
                  </div>
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                  $199 Per Month <q-chip dense square color="deep-purple-1" class="text-weight-medium"
                                                      text-color="deep-purple-6">popular</q-chip>
                  <div class="text-grey-7 text-caption">Standard plan for small to medium businesses</div>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </div>
        <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pr-md">
          <q-item class="q-pa-md bg-orange-1 rounded-borders">
            <q-item-section>
              <q-item-label class="text-subtitle1 text-weight-medium text-orange-7">
                We need your attention!
                <div class="text-orange-7 text-subtitle1 text-weight-medium text-caption q-pt-sm">Your plan requires update
                </div>
              </q-item-label>
            </q-item-section>
          </q-item>
          <div class="q-mt-md">
            <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle2">Days</span>
            <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="float-right text-subtitle2">26 of 30 Days</span>
            <q-linear-progress rounded size="10px"
                               :value="0.70" class="inline-block text-primary"
            />
            <span class="text-grey-7 text-caption">4 days remaining</span>
          </div>
        </div>
      </div>
    </q-card-section>
    <q-card-actions class="q-px-lg q-pt-none q-pb-lg" align="left">
      <q-btn @click="isUpgrade=true" color="primary" no-caps class="q-mr-sm" padding="8px 14px" label="Upgrade Plan">
      </q-btn>
      <q-btn flat class="bg-red-1 text-red-7" padding="8px 14px" no-caps label="Cancel Subscription">
      </q-btn>
    </q-card-actions>
  </q-card>
  <Profile2 :isUpgrade="isUpgrade" @close="isUpgrade=false" />
</template>

<script>
import {ref} from "vue";
import Profile2 from "components/cards/Dialog/Profile2.vue";

export default {
  name: "UserCurrentPlan",
  components: {Profile2},
  data() {
    return {
      selectedPlan: ref('standard'),
      isUpgrade: ref(false),
      userAccounts: ref([
        {
          type: 'New for you',
          email: true,
          browser: false,
          app: false,
        },
        {
          type: 'Account activity',
          email: false,
          browser: true,
          app: true,
        },
        {
          type: 'A new browser used to sign in',
          email: true,
          browser: true,
          app: true,
        },
        {
          type: 'A new device is linked',
          email: false,
          browser: true,
          app: false,
        },
      ])
    }
  }
}
</script>

<style scoped>

.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}

.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}
</style>
