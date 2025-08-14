<template>
  <q-card class="card_style" style="min-width: 580px">
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Expected Price</q-item-label>
              <q-item-label>
                <q-input type="number" v-model="selectedProperty.expectedPrice" placeholder="25,000" outlined dense hide-bottom-space>
                  <template v-slot:append>
                    <Icon style="font-size: 18px" icon="tabler:currency-dollar"/>
                  </template>
                </q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Price Per SQFT</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.priceSqFt" placeholder="500" outlined dense hide-bottom-space>
                  <template v-slot:append>
                    <Icon style="font-size: 18px" icon="tabler:currency-dollar"/>
                  </template>
                </q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Maintenance Charge</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.maintenanceCharge" placeholder="50" outlined dense hide-bottom-space>
                  <template v-slot:append>
                    <Icon style="font-size: 18px" icon="tabler:currency-dollar"/>
                  </template>
                </q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Maintenance Period</q-item-label>
              <q-item-label>
                <q-select color="primary" label-color="primary" outlined dense
                          v-model="selectedProperty.maintenancePeriod"
                          :options="['Monthly', 'Quarterly', 'Half Yearly', 'Yearly']"/>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Booking/Token Amount</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.bookingAmount" placeholder="250" outlined dense hide-bottom-space>
                  <template v-slot:append>
                    <Icon style="font-size: 18px" icon="tabler:currency-dollar"/>
                  </template>
                </q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Other Amount</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.otherAmount" placeholder="500" outlined dense hide-bottom-space>
                  <template v-slot:append>
                    <Icon style="font-size: 18px" icon="tabler:currency-dollar"/>
                  </template>
                </q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Show Price As
              </q-item-label>
              <q-item-label>
                <q-option-group :class="$q.dark.isActive ? 'dark_text' : ''"
                  :options="[
                      { label: 'Negotiable', value: 'negotiable', size: 'sm' },
                      { label: 'Call For Price', value: 'callForPrice', size: 'sm' }
                  ]"
                  type="radio"
                  v-model="selectedProperty.showPriceAs"
                />
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Price Includes
              </q-item-label>
              <q-item-label>
                <q-option-group :class="$q.dark.isActive ?'dark_text':''"
                  :options="[
                      { label: 'Car Parking', value: 'carParking', size: 'sm' },
                      { label: 'Club Membership', value: 'clubMembership', size: 'sm' }
                  ]"
                  type="checkbox"
                  v-model="selectedProperty.priceIncludes"
                />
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
  name: "PriceDetails",
  data() {
    return {
      selectedSection: ref('sell'),
      selectedProperty: ref({
        furnishingDetails: ['TV', 'AC', 'Fridge'],
        priceIncludes: ['carParking'],
        showPriceAs: 'negotiable'
      })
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
