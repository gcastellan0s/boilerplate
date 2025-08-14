<template>
  <q-dialog
    :model-value="isUpgrade" no-backdrop-dismiss
  >
    <q-card class="card_style" style="min-width: 580px">
        <span class="q-pa-lg">
        <q-card-section class="text-center">
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Upgrade Plan
            <q-btn icon="close" @click="$emit('close')" v-close-popup class="float-right" flat dense></q-btn>
          </div>
          <div class="text-h6 q-mt-sm text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Choose the best plan for user.
          </div>
        </q-card-section>
        <q-card-section>
          <div class="row q-col-gutter-md q-mx-lg">
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-card :style="selectedPlan === 'standard'? 'border-color: #7367F0':''" class="no-shadow q-pa-sm"
                      bordered>
                <q-card-section>
                  <q-radio dense color="primary" v-model="selectedPlan" val="standard">
                    <template v-slot:default>
                      <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">Standard</div>
                      <div class="text-caption text-grey-7">Standard - $99/month</div>
                    </template>
                  </q-radio>
                </q-card-section>
              </q-card>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-card :style="selectedPlan === 'basic'? 'border-color: #7367F0':''" class="no-shadow q-pa-sm" bordered>
                <q-card-section>
                  <q-radio dense color="primary" v-model="selectedPlan" val="basic">
                    <template v-slot:default>
                      <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">Basic</div>
                      <div class="text-caption text-grey-7">Basic - $0/month</div>
                    </template>
                  </q-radio>
                </q-card-section>
              </q-card>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-card :style="selectedPlan === 'enterprise'? 'border-color: #7367F0':''" class="no-shadow q-pa-sm"
                      bordered>
                <q-card-section>
                  <q-radio dense color="primary" v-model="selectedPlan" val="enterprise">
                    <template v-slot:default>
                      <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">Enterprise</div>
                      <div class="text-caption text-grey-7">Enterprise -<br/> $499/month</div>
                    </template>
                  </q-radio>
                </q-card-section>
              </q-card>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-card :style="selectedPlan === 'company'? 'border-color: #7367F0':''" class="no-shadow q-pa-sm"
                      bordered>
                <q-card-section>
                  <q-radio dense color="primary" v-model="selectedPlan" val="company">
                    <template v-slot:default>
                      <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">Company</div>
                      <div class="text-caption text-grey-7">Company -<br/> $999/month</div>
                    </template>
                  </q-radio>
                </q-card-section>
              </q-card>
            </div>
          </div>
        </q-card-section>
        <q-card-actions align="center" class="q-mr-sm q-pt-none q-mb-none">
          <q-btn label="Upgrade" no-caps color="primary" padding="8px 16px" class="q-mr-sm" v-close-popup></q-btn>
        </q-card-actions>
          </span>
      <q-separator/>
      <div class="row q-col-gutter-md q-mx-lg">
        <div class="col-12 q-pb-xl">
          <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1 q-pt-lg q-pb-sm">User current plan is standard plan</div>
          <span class="text-primary q-py-none text-h5"><sup class="text-subtitle1">$</sup>99</span>/ month
          <q-btn @click="cancelSubscription=true" label="Cancel Subscription" no-caps flat padding="8px 16px"
                 class="q-mr-sm text-red-5 bg-red-1 float-right"></q-btn>
        </div>
      </div>
    </q-card>
  </q-dialog>
  <q-dialog v-model="cancelSubscription" persistent transition-show="scale" transition-hide="scale">
    <q-card class="" style="min-width: 500px">
      <q-card-section class="q-pt-xl q-mt-sm">
          <div class="text-center flex flex-center" style="height: 80px;width: 80px;border-radius: 50%;border: 1px solid #ff9f43;margin: auto">
             <div style="font-size: 3rem;line-height: 1;color: #ff9f43">!</div>
          </div>
          <div class="text-subtitle1 text-grey-8 text-weight-medium text-center q-mt-md">
            Are you sure you want to cancel your subscription?
          </div>
      </q-card-section>

      <q-card-actions class="q-pl-lg text-center q-pb-md flex flex-center q-pb-xl">
        <q-btn @click="cancelSubscription=false;confirmSubscriptionFinal=true" padding="8px 15px" color="primary" no-caps label="Confirm"
               class="q-mr-sm">
        </q-btn>
        <q-btn @click="cancelSubscription=false;cancelSubscriptionFinal=true" padding="8px 15px" flat class="text-grey-7 bg-grey-3" no-caps label="Cancel">
        </q-btn>
      </q-card-actions>
    </q-card>
  </q-dialog>

  <q-dialog v-model="confirmSubscriptionFinal" persistent transition-show="scale" transition-hide="scale">
    <q-card class="" style="min-width: 500px">
      <q-card-section class="q-pt-xl q-mt-sm">
          <div class="text-center flex flex-center" style="height: 80px;width: 80px;border-radius: 50%;border: 1px solid #29c76f;margin: auto">
             <div style="font-size: 3rem;line-height: 1;color: #29c76f">&#x2713;</div>
          </div>
          <div class="text-h5 text-grey-8 text-center q-mt-md">
            Unsubscribed!
          </div>
          <div class="text-subtitle1 text-grey-8 text-center q-mt-md">
            Your subscription cancelled successfully.
          </div>
      </q-card-section>

      <q-card-actions class="q-pl-lg text-center q-pb-md flex flex-center q-pb-xl">
        <q-btn @click="confirmSubscriptionFinal=false" padding="8px 20px" color="green" no-caps label="Ok"
               class="q-mr-sm">
        </q-btn>
      </q-card-actions>
    </q-card>
  </q-dialog>

  <q-dialog v-model="cancelSubscriptionFinal" persistent transition-show="scale" transition-hide="scale">
    <q-card class="" style="min-width: 500px">
      <q-card-section class="q-pt-xl q-mt-sm">
          <div class="text-center flex flex-center" style="height: 80px;width: 80px;border-radius: 50%;border: 1px solid #ea5355;margin: auto">
             <div style="font-size: 3rem;line-height: 1;color: #ea5355">X</div>
          </div>
          <div class="text-h5 text-grey-8 text-center q-mt-md">
            Cancelled
          </div>
          <div class="text-subtitle1 text-grey-8 text-center q-mt-md">
            Unsubscription Cancelled!
          </div>
      </q-card-section>

      <q-card-actions class="q-pl-lg text-center q-pb-sm flex flex-center q-pb-xl">
        <q-btn @click="cancelSubscriptionFinal=false" padding="8px 20px" color="green" no-caps label="Ok"
               class="q-mr-sm">
        </q-btn>
      </q-card-actions>
    </q-card>
  </q-dialog>

</template>

<script>
export default {
  name: "Profile",
  props: ['isUpgrade'],
  data(){
    return {
      selectedPlan:'standard',
      cancelSubscription: false,
      confirmSubscriptionFinal: false,
      cancelSubscriptionFinal: false
    }
  }
}
</script>
