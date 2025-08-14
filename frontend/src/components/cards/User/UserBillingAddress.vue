<template>
  <div class="row q-col-gutter-lg">
    <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
      <q-card class="shadow_custom q-py-sm q-pa-none q-ma-none">
        <q-card-section>
          <q-item dense class="q-px-sm">
            <q-item-section>
              <q-item-label>
                <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-weight-medium title">Billing Address</div>
              </q-item-label>
            </q-item-section>
          </q-item>
        </q-card-section>
        <q-card-section class="q-px-sm q-pt-none"
                        :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
          <div class="row">
            <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
              <q-list dense padding>
                <q-item>
                  <q-item-section side>
                  <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                    Company Name:
                    <span class="text-grey-6">Pixinvent</span>
                  </span>
                  </q-item-section>
                </q-item>
                <q-item>
                  <q-item-section side>
                  <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                    Billing Email:
                    <span class="text-grey-6">gertrude@gmail.com</span>
                  </span>
                  </q-item-section>
                </q-item>
                <q-item>
                  <q-item-section side>
                  <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                    Tax ID:
                    <span class="text-grey-6">TAX-875623</span>
                  </span>
                  </q-item-section>
                </q-item>
                <q-item>
                  <q-item-section side>
                  <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                    VAT Number:
                    <span class="text-grey-6">SDF754K77</span>
                  </span>
                  </q-item-section>
                </q-item>
                <q-item>
                  <q-item-section side>
                  <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                    Billing Address:
                    <span class="text-grey-6">100 Water Plant Avenue, Building 1303 Wake Island</span>
                  </span>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
            <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
              <q-list dense padding>
                <q-item>
                  <q-item-section side>
                  <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                    Contact:
                    <span class="text-grey-6">+1(609) 933-44-22</span>
                  </span>
                  </q-item-section>
                </q-item>
                <q-item>
                  <q-item-section side>
                  <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                    Country:
                    <span class="text-grey-6">USA</span>
                  </span>
                  </q-item-section>
                </q-item>
                <q-item>
                  <q-item-section side>
                  <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                    State:
                    <span class="text-grey-6">Queensland</span>
                  </span>
                  </q-item-section>
                </q-item>
                <q-item>
                  <q-item-section side>
                  <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                    Zip Code:
                    <span class="text-grey-6">403114</span>
                  </span>
                  </q-item-section>
                </q-item>
              </q-list>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script>
import avatar1 from '../../../assets/avatars/avatar-1.png'

export default {
  name: "UserBillingAddress",
  data() {
    return {
      avatar1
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

.list_title {
  font-size: 1.125rem !important;
  font-weight: 500;
  line-height: 1.5rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}
</style>
