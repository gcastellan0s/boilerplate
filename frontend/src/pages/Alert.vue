<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
          </q-card-section>
          <q-card-section>
            <q-banner class="bg-primary text-white rounded-borders" :dark="false">Good Morning! Start your day with some
              alerts.
            </q-banner>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Dense with out Rounded</div>
          </q-card-section>
          <q-card-section>
            <q-banner dense class="bg-primary text-white" :dark="false">
              Unfortunately, the credit card did not go through, please try again.
              <template v-slot:action>
                <q-btn flat color="white" label="Dismiss"/>
                <q-btn flat color="white" label="Update Credit Card"/>
              </template>
            </q-banner>

            <q-banner dense class="q-my-md" :class="$q.dark.isActive ? 'bg-grey-9' : 'bg-grey-2'" :dark="false">
              <template v-slot:avatar>
                <q-icon name="signal_wifi_off" color="primary"/>
              </template>
              You have lost connection to the internet. This app is offline.
              <template v-slot:action>
                <q-btn flat color="primary" label="Turn on Wifi"/>
              </template>
            </q-banner>

            <q-banner dense inline-actions class="text-white bg-red" :dark="false">
              You have lost connection to the internet. This app is offline.
              <template v-slot:action>
                <q-btn flat color="white" label="Turn ON Wifi"/>
              </template>
            </q-banner>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">With Diffrent colors
              primary, secondary, info, positive, negative,
            </div>
          </q-card-section>
          <q-card-section>
            <q-banner class="bg-primary text-white rounded-borders" :dark="false">
              I'm an alert with primary background color.
            </q-banner>
            <q-banner class="bg-secondary text-white rounded-borders q-my-md" :dark="false">
              I'm an alert with secondary background color.
            </q-banner>
            <q-banner class="bg-info text-white rounded-borders q-my-md" :dark="false">
              I'm an alert with info background color.
            </q-banner>
            <q-banner class="bg-positive text-white rounded-borders q-my-md" :dark="false">
              I'm an alert with positive background color.
            </q-banner>
            <q-banner class="bg-negative text-white rounded-borders" :dark="false">
              I'm an alert with negative background color.
            </q-banner>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              You can use avatar slot
            </div>
          </q-card-section>
          <q-card-section>
            <q-banner class="bg-primary text-white rounded-borders" :dark="false">
              <template v-slot:avatar>
                <q-icon name="signal_wifi_off" color="white"/>
              </template>
              You have lost connection to the internet. This app is offline.
            </q-banner>

            <q-banner class="bg-secondary text-white rounded-borders q-my-md" :dark="false">
              <template v-slot:avatar>
                <q-icon name="person" color="white"/>
              </template>
              User Log in successfully.
            </q-banner>
            <q-banner class="bg-positive text-white rounded-borders" :dark="false">
              <template v-slot:avatar>
                <q-icon name="signal_wifi_off" color="white"/>
              </template>
              You have lost connection to the internet. This app is offline.
            </q-banner>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Inline Action
            </div>
          </q-card-section>
          <q-card-section>
            <q-banner inline-actions rounded class="bg-orange text-white" :dark="false">
              You have lost connection to the internet. This app is offline.

              <template v-slot:action>
                <q-btn flat label="Turn ON Wifi"/>
                <q-btn flat label="Dismiss"/>
              </template>
            </q-banner>

            <q-banner inline-actions class="bg-secondary text-white rounded-borders q-my-md" :dark="false">
              <template v-slot:avatar>
                <q-icon name="person" color="white"/>
              </template>
              User Log in successfully.
              <template v-slot:action>
                <q-btn flat dense round icon="close" class="q-ml-md"/>
              </template>
            </q-banner>
            <q-banner inline-actions class="bg-positive text-white rounded-borders" :dark="false">
              <template v-slot:avatar>
                <q-icon name="signal_wifi_off" color="white"/>
              </template>
              You have lost connection to the internet. This app is offline.
              <template v-slot:action>
                <q-btn flat dense round icon="close" class="q-ml-md"/>
              </template>
            </q-banner>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
export default {
  name: "Alert"
}
</script>
