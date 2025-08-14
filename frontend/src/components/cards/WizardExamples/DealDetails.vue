<template>
  <q-card class="card_style" style="min-width: 580px">
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Deal Title</q-item-label>
              <q-item-label>
                <q-input v-model="selectedDeal.dealTitle" outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Deal Code</q-item-label>
              <q-item-label>
                <q-input v-model="selectedDeal.dealCode" outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Deal Description</q-item-label>
              <q-item-label>
                <q-input type="textarea" v-model="selectedDeal.dealDescription" placeholder="4" outlined dense
                         hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Offered Items</q-item-label>
              <q-item-label>
                <q-select multiple use-chips color="primary" label-color="primary" outlined dense
                          v-model="selectedDeal.offeredItems"
                          :options="['Apple iPhone 12 Pro Max (256GB)', 'Apple iPhone 12 Pro (512GB)', 'Apple iPhone 11 Pro Max (256GB)', 'Apple iPhone 11 (64GB)', 'Apple iPhone 12 Mini (256GB)', 'OnePlus Nord CE 56 (128GB)']"/>
              </q-item-label>
            </q-item-section>
          </q-item>
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Cart Condition</q-item-label>
              <q-item-label>
                <q-select color="primary" label-color="primary" outlined dense
                          v-model="selectedDeal.cartCondition"
                          :options="['Cart must contain all selected Downloads', 'Cart needs one or more of the selected Downloads']"/>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Deal Duration</q-item-label>
              <q-item-label>
                <q-input v-model="selectedDeal.dealDuration" outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Notify Users
              </q-item-label>
              <q-item-label class="q-pt-sm">
                <q-checkbox :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="q-mr-sm" dense v-model="selectedDeal.email" label="Email" />
                <q-checkbox :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="q-mr-sm" dense v-model="selectedDeal.sms" label="SMS" />
                <q-checkbox :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="q-mr-sm" dense v-model="selectedDeal.pushNotification" label="Push Notification" />
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>
<script>
import {ref} from "vue";

export default {
  name: "DealDetails",
  data() {
    return {
      selectedDeal: ref({email: false, sms: false, pushNotification: false})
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
