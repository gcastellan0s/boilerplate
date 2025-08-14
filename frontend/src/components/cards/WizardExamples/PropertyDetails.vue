<template>
  <q-card class="card_style" style="min-width: 580px">
    <q-card-section class="q-pt-lg">
      <div class="row q-col-gutter-md q-mx-none">
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-card @click="selectedSection = 'sell'"
                  :style="selectedSection === 'sell'? 'border-color: #7367F0':''"
                  class="no-shadow cursor-pointer q-pa-sm"
                  bordered>
            <q-card-section class="text-center">
              <Icon icon="tabler:home" style="color:grey;font-size: 28px"></Icon>
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                   class="text-subtitle1">Sell the property
              </div>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="q-mt-sm" caption lines="2">Post your property for sale. Unlimited free listing.
              </q-item-label>
              <q-radio class="q-mt-sm" size="32px" dense color="primary" v-model="selectedSection" val="sell">
              </q-radio>
            </q-card-section>
          </q-card>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-card @click="selectedSection = 'rent'" :style="selectedSection === 'rent'? 'border-color: #7367F0':''"
                  class="no-shadow cursor-pointer q-pa-sm"
                  bordered>
            <q-card-section class="text-center">
              <Icon icon="tabler:wallet" style="color:grey;font-size: 28px"></Icon>
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                   class="text-subtitle1">Rent the property
              </div>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="q-mt-sm" caption lines="2">Post your property for rent. Unlimited free listing.
              </q-item-label>
              <q-radio class="q-mt-sm" size="32px" dense color="primary" v-model="selectedSection" val="rent">
              </q-radio>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </q-card-section>
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Property type</q-item-label>
              <q-item-label>
                <q-select color="primary" label-color="primary" outlined dense
                          v-model="selectedProperty.propertyType"
                          :options="['Residential', 'Commercial']"/>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Zip Code</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.zipCode" placeholder="123456" outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Country</q-item-label>
              <q-item-label>
                <q-select color="primary" label-color="primary" outlined dense
                          v-model="selectedProperty.country"
                          :options="['India', 'UK', 'USA', 'Aus', 'Germany']"/>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">State</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.state" placeholder="California" outlined dense
                         hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">City</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.city" placeholder="Los Angeles" outlined dense
                         hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Landmark</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.landmark" placeholder="Near to bus stop" outlined dense
                         hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Address</q-item-label>
              <q-item-label>
                <q-input type="textarea" v-model="selectedProperty.address" outlined dense
                         hide-bottom-space></q-input>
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
  name: "PropertyDetails",
  data() {
    return {
      selectedSection: ref('sell'),
      selectedProperty: ref({})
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
