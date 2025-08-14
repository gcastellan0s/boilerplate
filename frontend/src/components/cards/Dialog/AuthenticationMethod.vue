<template>
  <div class="fit">
    <q-card bordered class="card_style no-shadow">
      <q-card-section class="text-center">
        <q-avatar>
          <Icon icon="tabler:lock-plus"/>
        </q-avatar>
      </q-card-section>
      <q-card-section class="text-center text-h6 q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Select Authentication Method
      </q-card-section>
      <q-card-section class="text-center subtitle q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        You also need to select a method by which the proxy authenticates to the directory serve.
      </q-card-section>
      <q-card-section class="text-center">
        <q-btn text-color="white" color="primary" label="Show" @click="medium=true"
               class="card_style no-shadow" no-caps></q-btn>
      </q-card-section>
    </q-card>
    <q-dialog
      v-model="medium"
    >
      <q-card style="width: 650px; max-width: 80vw;" class="q-pa-lg">
        <q-card-section class="text-center">
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Select Authentication Method
          </div>
          <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            You also need to select a method by which the proxy authenticates to the directory serve.
          </div>
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="medium=false"></q-btn>
        </q-card-section>

        <q-card-section style="text-align: left !important;" class="q-pt-none row">
          <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12 q-pa-md">
            <q-item clickable class=" card_style" style="border: 1px solid rgba(0, 0, 0, 0.12);" @click="address='authenticator'" :style="address==='authenticator'?{'border':' 1px solid #7367f0'}:($q.dark.isActive ?{'border':' 0.5px solid #9ca0bb'}:{})">
              <q-item-section side>
                <q-avatar>
                  <Icon :style="address==='authenticator'?{'color':'#7367f0 !important'}:('')" icon="tabler:settings"/>
                </q-avatar>
              </q-item-section>
              <q-item-section>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" :style="address==='authenticator'?{'color':'#7367f0 !important'}:('')" class="text-subtitle1">Authenticator
                  Apps
                </div>
                <div class="text-caption text-grey-7" :style="address==='authenticator'?{'color':'#7367f0 !important'}:('')" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">Get code from an app like Google Authenticator or Microsoft
                  Authenticator.
                </div>
              </q-item-section>
            </q-item>
          </div>
          <div style="text-align: left !important;" class="col-lg-12 col-md-12 col-xs-12 col-sm-12 q-pa-md">
            <q-item clickable class=" card_style" style="border: 1px solid rgba(0, 0, 0, 0.12);" @click="address='sms'" :style="address==='sms'?{'border':' 1px solid #7367f0'}:($q.dark.isActive ?{'border':' 0.5px solid #9ca0bb'}:{})">
              <q-item-section side>
                <q-avatar>
                  <Icon :style="address==='sms'?{'color':'#7367f0 !important'}:''" icon="tabler:message-circle"/>
                </q-avatar>
              </q-item-section>
              <q-item-section>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" :style="address==='sms'?{'color':'#7367f0 !important'}:('')" class="text-subtitle1">SMS
                </div>
                <div class="text-caption" :style="address==='sms'?{'color':'#7367f0 !important'}:('')" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">We will send a code via SMS if you need to use your backup login
                    method.
                </div>
              </q-item-section>
            </q-item>
          </div>
        </q-card-section>


        <q-card-actions class="q-ml-sm q-mb-md q-pt-none" align="center">
          <q-btn class="card_style" color="primary" padding="sm lg" @click="medium=false;medium2=true" no-caps
                 label="Submit"/>
          <q-btn class="q-ml-lg card_style" text-color="grey-8" color="grey-4" padding="sm lg" no-caps label="Cancel"/>
        </q-card-actions>
      </q-card>
    </q-dialog>
    <q-dialog
      v-model="medium2"
    >
      <q-card style="width: 600px; max-width: 80vw;" class="q-pa-lg">
        <q-card-section class="text-center" v-if="address==='authenticator'">
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Add Authenticator App
          </div>
          <div class="text-h6 q-mt-md text-left" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Authenticator Apps
          </div>
          <div class="text-caption text-left" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Using an authenticator app like Google Authenticator, Microsoft Authenticator, Authy, or 1Password, scan the
            QR code. It will generate a 6 digit code for you to enter below.
          </div>
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="medium2=false"></q-btn>
          <q-img
            width="122px"
            :src="themeselectionQr"
            alt=""
          />

          <q-badge color="lime-3" class="full-width text-left q-pa-md text-deep-orange-7">
            ASDLKNASDA9AHS678dGhASD78AB<br/>
            If you are unable to scan the QR code, you can manually enter the secret key below.
          </q-badge>
          <q-item dense class="text-left q-mt-md  q">
            <q-item-section class="q-pa-none">
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Enter Authentication Code
              </q-item-label>
              <q-item-label>
                <q-input v-model="auth_code" outlined dense></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </q-card-section>
        <q-card-section class="text-center" v-else>
          <div class="text-h6 q-mt-md text-left" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Verify Your Mobile Number for SMS
          </div>
          <div class="text-caption text-left" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Enter your mobile phone number with country code and we will send you a verification code.
          </div>
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="medium2=false"></q-btn>
          <q-item dense class="text-left q-mt-md  q">
            <q-item-section class="q-pa-none">
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Phone Number
              </q-item-label>
              <q-item-label>
                <q-input v-model="phone" outlined dense></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </q-card-section>
        <q-card-actions class="q-ml-sm q-mb-md q-pt-none" align="right">
          <q-btn class="card_style" color="primary" padding="sm lg" @click="medium2=false" no-caps label="Continue"/>
          <q-btn class="q-ml-lg card_style" text-color="grey-8" color="grey-4" padding="sm lg" @click="medium2=false"
                 no-caps label="Cancel"/>
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import themeselectionQr from '../../../assets/pages/themeselection-qr.png'

export default {
  name: "AuthenticationMethod",
  data() {
    return {
      themeselectionQr,
      medium: false,
      medium2: false,
      auth_code: '',
      phone: '',
      address: 'authenticator',
      user_data: {
        card_number: '',
        name: '',
        expiry: '',
        cvv: '',
        payment_method: false,
      }
    }
  }
}
</script>

<style scoped>

.subtitle {
  font-size: 0.9375rem !important;
  font-weight: 400;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
