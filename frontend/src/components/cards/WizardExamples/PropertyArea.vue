<template>
  <q-card class="card_style" style="min-width: 580px">
    <q-card-section>
      <div class="row q-col-gutter-md">
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Total Area</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.totalArea" placeholder="1000" outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Carpet Area</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.carpetArea" placeholder="800" outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Plot Area</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.plotArea" placeholder="800" outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Available From</q-item-label>
              <q-item-label>
                <q-input v-model="selectedProperty.plotArea" outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Possession Status
              </q-item-label>
              <q-item-label>
                <q-option-group :class="$q.dark.isActive ?'dark_text':''"
                  :options="[
                      { label: 'Under Construction', value: 'underConstruction', size: 'sm' },
                      { label: 'Ready to Move', value: 'readyToMove', size: 'sm' }
                  ]"
                  type="radio"
                  v-model="selectedProperty.possessionStatus"
                />
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Transaction Type
              </q-item-label>
              <q-item-label>
                <q-option-group :class="$q.dark.isActive ?'dark_text':''"
                  :options="[
                      { label: 'New Property', value: 'newProperty', size: 'sm' },
                      { label: 'Resale', value: 'resale', size: 'sm' }
                  ]"
                  type="radio"
                  v-model="selectedProperty.transactionType"
                />
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Is Property Facing Main Road?
              </q-item-label>
              <q-item-label>
                <q-option-group :class="$q.dark.isActive ?'dark_text':''"
                  :options="[
                      { label: 'Yes', value: 'yes', size: 'sm' },
                      { label: 'No', value: 'no', size: 'sm' }
                  ]"
                  type="radio"
                  v-model="selectedProperty.mainRdFacing"
                />
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Gated Colony
              </q-item-label>
              <q-item-label>
                <q-option-group :class="$q.dark.isActive ?'dark_text':''"
                  :options="[
                      { label: 'Yes', value: 'yes', size: 'sm' },
                      { label: 'No', value: 'no', size: 'sm' }
                  ]"
                  type="radio"
                  v-model="selectedProperty.gatedColony"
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
  name: "PropertyArea",
  data() {
    return {
      selectedSection: ref('sell'),
      selectedProperty: ref({
        furnishingDetails: ['TV', 'AC', 'Fridge'],
        possessionStatus: 'underConstruction',
        transactionType: 'newProperty',
        mainRdFacing: 'no',
        gatedColony: 'no'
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
