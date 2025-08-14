<template>
  <q-card class="card_style" style="min-width: 580px">
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Bedrooms</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.bedrooms" placeholder="3" outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Flat No</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.flatNo" placeholder="12" outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Bathroom</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.bathroom" placeholder="4" outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Furnished Status</q-item-label>
              <q-item-label>
                <q-select color="primary" label-color="primary" outlined dense
                          v-model="selectedProperty.furnishedStatus"
                          :options="['Fully Furnished', 'Furnished', 'Semi-Furnished', 'Unfurnished']"/>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Furnishing Details</q-item-label>
              <q-item-label>
                <q-select
                  outlined
                  dense
                  v-model="selectedProperty.furnishingDetails"
                  use-chips
                  multiple
                  input-debounce="0"
                  :options="['TV', 'AC', 'RO', 'Bed', 'Fridge', 'Wifi', 'Sofa']"
                />
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Is There Any Common Area?
              </q-item-label>
              <q-item-label>
                <q-option-group :class="$q.dark.isActive ?'dark_text':''"
                  :options="[
                      { label: 'Yes', value: 'yes', size: 'sm' },
                      { label: 'No', value: 'no', size: 'sm' }
                  ]"
                  type="radio"
                  v-model="selectedProperty.commonAreaOne"
                />
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Is There Any Common Area?
              </q-item-label>
              <q-item-label>
                <q-option-group :class="$q.dark.isActive ?'dark_text':''"
                  :options="[
                      { label: 'Yes', value: 'yes', size: 'sm' },
                      { label: 'No', value: 'no', size: 'sm' }
                  ]"
                  type="radio"
                  v-model="selectedProperty.commonAreaTwo"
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
  name: "PropertyFeatures",
  data() {
    return {
      selectedSection: ref('sell'),
      selectedProperty: ref({furnishingDetails: ['TV', 'AC', 'Fridge'], commonAreaOne: 'yes', commonAreaTwo: 'no'})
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
