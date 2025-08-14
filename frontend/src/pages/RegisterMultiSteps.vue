<template>
  <div class="main_bg">
    <div class="row" style="height: 100vh">
      <div v-if="!$q.screen.lt.sm" class="col-4">
        <div style="background: #f8f7fa;height: 100%;border-radius: 15px" class="flex flex-center relative-position">
          <img alt="" style="height: 550px;"
               src="../assets/illustrations/auth-register-multisteps-illustration.png"/>
          <img alt="" style="position: absolute;overflow-clip-margin: content-box;width: 100%;bottom: 0%;left: 0%;height: 35%;"
               src="../assets/illustrations/bg-shape-image-light.png"/>
        </div>
      </div>
      <div class="flex flex-center" :class="$q.screen.lt.sm?'col-12':'col-8 q-px-xl'">
        <q-card
          flat
          style="width: 100%"
        >
          <div>
            <q-card-section class="q-px-lg">
              <q-stepper
                flat
                v-model="step"
                ref="stepper"
                color="primary"
                animated
              >
                <q-step
                  :name="1"
                  title="Account"
                  caption="Account Details"
                  icon="settings"
                  :done="step > 1"
                >

                  <div class="text-grey-9 text-h6" style="font-weight: normal">Account Information</div>
                  <div class="text-grey-8 ">Enter Your Account Details</div>
                  <div class="row q-mt-lg q-col-gutter-md">
                    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pr-sm">
                      <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Username</q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                      <q-item-label class="" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Email
                      </q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                  </div>
                  <div class="row q-col-gutter-md">
                    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                      <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Password</q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                      <q-item-label class="" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Confirm Password
                      </q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                  </div>
                  <q-item-label class="q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Profile Link
                  </q-item-label>
                  <q-input dense class="q-py-sm" outlined/>
                </q-step>

                <q-step
                  :name="2"
                  title="Personal"
                  caption="Enter Information"
                  icon="create_new_folder"
                  :done="step > 2"
                >

                  <div class="text-grey-9 text-h6" style="font-weight: normal">Personal Information</div>
                  <div class="text-grey-8 ">Enter Your Personal Details</div>
                  <div class="row q-mt-lg q-col-gutter-md">
                    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                      <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">First Name</q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                      <q-item-label class="" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Last Name
                      </q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                  </div>
                  <div class="row q-col-gutter-md">
                    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                      <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Mobile</q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                      <q-item-label class="" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Pincode
                      </q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                  </div>
                  <q-item-label class="q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Address
                  </q-item-label>
                  <q-input dense class="q-py-sm" outlined/>

                  <q-item-label class="q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Landmark
                  </q-item-label>
                  <q-input dense class="q-py-sm" outlined/>

                  <div class="row q-mt-xs q-col-gutter-md">
                    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pr-sm">
                      <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">City</q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                      <q-item-label class="" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">State
                      </q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                  </div>
                </q-step>

                <q-step
                  :name="3"
                  title="Billing"
                  caption="Payment Details"
                  icon="assignment"
                >
                  <div class="text-grey-9 text-h6" style="font-weight: normal">Select Plan</div>
                  <div class="text-grey-8 ">Select plan as per your requirement</div>

                  <div class="row q-col-gutter-sm text-center">
                    <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
                      <div @click="active_plan='starter'" class="q-px-lg q-pt-md cursor-pointer"
                           style="height: 170px;border-radius: 5px;border: 1px solid lightgrey"
                           :style="{'border-color': active_plan==='starter' ? '#7367F0' : 'lightgrey'}">
                        <div class="text-grey-9 text-h6" style="font-weight: normal">Starter</div>
                        <div class="text-grey-8 ">A simple start for everyone.</div>
                        <div class="q-mt-md">
                          <span class="text-h6 text-primary">$0</span>
                          <span class="text-grey-7">/month</span>
                        </div>
                        <div class="text-center q-mt-md">
                          <div
                            :style="{'border': active_plan==='starter' ? '4px solid #7367F0' : '1px solid lightgrey'}"
                            class="inline-block" style="border-radius: 50%;height: 15px;width: 15px;"></div>
                        </div>
                      </div>
                    </div>
                    <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
                      <div @click="active_plan='standard'" class="q-px-lg q-pt-sm cursor-pointer"
                           style="height: 170px;border-radius: 5px;border: 1px solid lightgrey"
                           :style="{'border-color': active_plan==='standard' ? '#7367F0' : 'lightgrey'}">
                        <div class="text-grey-9 text-h6" style="font-weight: normal">Standard</div>
                        <div class="text-grey-8 ">A simple start for everyone.</div>
                        <div class="q-mt-md">
                          <span class="text-h6 text-primary">$99</span>
                          <span class="text-grey-7">/month</span>
                        </div>
                        <div class="text-center q-mt-md">
                          <div
                            :style="{'border': active_plan==='standard' ? '4px solid #7367F0' : '1px solid lightgrey'}"
                            class="inline-block" style="border-radius: 50%;height: 15px;width: 15px;"></div>
                        </div>
                      </div>
                    </div>
                    <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
                      <div @click="active_plan='enterprise'" class="q-px-lg q-pt-sm cursor-pointer"
                           style="height: 170px;border-radius: 5px;border: 1px solid lightgrey"
                           :style="{'border-color': active_plan==='enterprise' ? '#7367F0' : 'lightgrey'}">
                        <div class="text-grey-9 text-h6" style="font-weight: normal">Enterprise</div>
                        <div class="text-grey-8 ">A simple start for everyone.</div>
                        <div class="q-mt-md">
                          <span class="text-h6 text-primary">$499</span>
                          <span class="text-grey-7">/month</span>
                        </div>
                        <div class="text-center q-mt-md">
                          <div
                            :style="{'border': active_plan==='enterprise' ? '4px solid #7367F0' : '1px solid lightgrey'}"
                            class="inline-block" style="border-radius: 50%;height: 15px;width: 15px;"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="text-grey-9 text-h6" style="font-weight: normal">Payment Information</div>
                  <div class="text-grey-8 ">Enter your card information</div>
                  <div class="row q-mt-lg">
                    <div class="col-12 q-pr-sm">
                      <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Card Number</q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                  </div>
                  <div class="row q-mt-md">
                    <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12 q-pr-sm">
                      <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Name on Card</q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                    <div class="col-3 q-px-sm">
                      <q-item-label class="" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Expiry
                      </q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                    <div class="col-3 q-pl-sm">
                      <q-item-label class="" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">CVV
                      </q-item-label>
                      <q-input dense class="q-py-sm" outlined/>
                    </div>
                  </div>
                </q-step>

                <template v-slot:navigation>
                  <q-stepper-navigation>
                    <q-btn @click="$refs.stepper.next()" :icon="step === 3 ? 'check' : 'arrow_forward'" flat
                           style="color: white" :style="{'background':step === 3 ? '#29c76f' : '#7367F0'}"
                           class=" float-right" :label="step === 3 ? 'Finish' : 'Next'"/>
                    <q-btn v-if="step > 1" flat style="background: #f1f1f2;color: grey"
                           @click="$refs.stepper.previous()" label="Previous" icon="arrow_back"
                           class=" "/>
                  </q-stepper-navigation>
                </template>
              </q-stepper>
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
      remember_me: ref(false),
      step: ref(1),
      active_plan: ref('starter')
    }
  },
  methods: {}
})
</script>

<style>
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

</style>
