<template>
  <q-card class="card_style" style="min-width: 580px">
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">User Type</q-item-label>
              <q-item-label>
                <q-select multiple use-chips color="primary" label-color="primary" outlined dense
                          v-model="selectedDeal.userType"
                          :options="['All', 'Registered', 'Unregistered', 'Prime Member']"/>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Max Users</q-item-label>
              <q-item-label>
                <q-input v-model="selectedDeal.maxUsers" outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Minimum Cart Amount</q-item-label>
              <q-item-label>
                <q-input v-model="selectedDeal.minimumCartAmount" outlined dense
                         hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Promotion Fee</q-item-label>
              <q-item-label>
                <q-input v-model="selectedDeal.promotionFee" outlined dense
                         hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Payment Method</q-item-label>
              <q-item-label>
                <q-select color="primary" label-color="primary" outlined dense
                          v-model="selectedDeal.paymentMethod"
                          :options="['Any', 'Credit Card', 'Net Banking', 'Wallet']"/>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Deal Status</q-item-label>
              <q-item-label>
                <q-select color="primary" label-color="primary" outlined dense
                          v-model="selectedDeal.dealStatus"
                          :options="['Active', 'Inactive', 'Suspended', 'Abandoned']"/>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label>
                <q-toggle dense :class="$q.dark.isActive ? 'dark_text' : ''"
                  v-model="selectedDeal.isSingleUse" label="Limit this discount to single-use per customer?" />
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
  name: "DealUsage",
  data() {
    return {
      selectedDeal: ref({isSingleUse: false})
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
