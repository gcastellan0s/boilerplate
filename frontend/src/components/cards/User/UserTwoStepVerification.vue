<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-weight-medium title">Two-step
              verification
            </div>
          </q-item-label>
          <q-item-label>
            <div class="text-grey-6  col-12 sub_title">Keep your account secure with authentication step.</div>
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pt-none q-pb-sm q-px-sm">
      <div class="row">
        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 q-pr-md">
          <div class="row">
            <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">SMS</q-item-label>
                  <q-item-label>
                    <q-input placeholder="+1(968) 819-2547" outlined dense hide-bottom-space>
                      <template v-slot:append>
                        <Icon @click="isEdit=true" icon="tabler:edit" class="cursor-pointer"/>
                        <Icon icon="tabler:trash" class="cursor-pointer q-ml-sm"/>
                      </template>
                    </q-input>
                  </q-item-label>
                  <q-item-label>
                    <div class="text-grey-7 q-my-md col-12 sub_title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Two-factor authentication adds an additional layer
                      of
                      security to your account by requiring more than just a password to log in. <span
                        class="cursor-pointer text-primary">Learn more</span>.
                    </div>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </div>
      </div>
    </q-card-section>
  </q-card>
  <q-dialog
    v-model="isEdit"
  >
    <q-card class="card_style q-py-lg" style="min-width: 780px">
      <q-card-section class="text-center">
        <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Select Authentication Method
          <q-btn icon="close" v-close-popup class="float-right" flat dense></q-btn>
        </div>
        <div class="text-h6 q-mt-sm text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          You also need to select a method by which the proxy authenticates to the directory serve.
        </div>
      </q-card-section>
      <q-card-section>
        <div class="row q-col-gutter-md q-mx-lg">
          <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
            <q-card @click="selectedMethod='authApp'" :style="selectedMethod === 'authApp'? {'border':' 1px solid #7367f0'}:($q.dark.isActive ?{'border':' 0.5px solid #9ca0bb'}:{})" class="cursor-pointer no-shadow" bordered>
              <q-card-section>
                <q-item :class="selectedMethod === 'authApp'? 'text-primary':'text-grey-7'"
                >
                  <q-item-section side class="q-pr-sm">
                    <Icon :style="selectedMethod === 'authApp'? 'color: #7367F0':''" style="font-size: 35px" icon="tabler:settings" class="cursor-pointer q-ml-sm"/>
                  </q-item-section>

                  <q-item-section class="text-left">
                    <q-item-label class="text-h6 color" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                      Authenticator Apps
                    </q-item-label>
                    <q-item-label class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                      Get code from an app like Google Authenticator or Microsoft Authenticator.
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
            <q-card @click="selectedMethod='sms'" :style="selectedMethod === 'sms'? {'border':' 1px solid #7367f0'}:($q.dark.isActive ?{'border':' 0.5px solid #9ca0bb'}:{})" class="cursor-pointer no-shadow" bordered>
              <q-card-section>
                <q-item :class="selectedMethod === 'sms'? 'text-primary':'text-grey-7'"
                >
                  <q-item-section side class="q-pr-sm">
                    <Icon :style="selectedMethod === 'sms'? 'color: #7367F0':''" style="font-size: 35px" icon="tabler:settings" class="cursor-pointer q-ml-sm"/>
                  </q-item-section>

                  <q-item-section class="text-left">
                    <q-item-label class="text-h6 color" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                      SMS
                    </q-item-label>
                    <q-item-label class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                      We will send a code via SMS if you need to use your backup login method.
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </q-card-section>
      <q-card-actions align="center" class="q-mr-sm q-pt-none q-mb-none">
        <q-btn label="Submit" no-caps color="primary" padding="8px 16px" class="q-mr-sm" v-close-popup></q-btn>
        <q-btn flat label="Close" no-caps class="text-grey-6 bg-grey-3" padding="8px 16px" v-close-popup
               outline></q-btn>
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import {ref} from "vue";

export default {
  name: "UserTwoStepVerification",
  data() {
    return {
      isEdit: ref(false),
      selectedMethod: ref("authApp")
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
