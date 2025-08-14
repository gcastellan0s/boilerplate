<template>
  <q-card class="card_style">
    <q-card-section class="q-pt-lg">
      <q-card class="no-shadow q-ml-md cursor-pointer q-pa-none"
              bordered>
        <q-card-section class="q-pa-none">
          <div class="flex flex-center q-pa-none">
            <img style="width: 280px;" :src="topImg" alt="John's Avatar"/>
          </div>
        </q-card-section>
      </q-card>
    </q-card-section>
    <q-card-section class="q-pt-sm">
      <div class="row q-col-gutter-md q-mx-none">
        <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
          <q-card @click="selectedSection = 'builder'"
                  :style="selectedSection === 'builder'? 'border-color: #7367F0':''"
                  class="no-shadow cursor-pointer q-pa-sm"
                  bordered>
            <q-card-section class="text-center">
              <Icon icon="tabler:building-community" style="color:grey;font-size: 28px"></Icon>
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                   class="text-subtitle1">Percentage
              </div>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="q-mt-sm" caption lines="2">
                Create a deal which offer uses some % off (i.e 5% OFF) on total.
              </q-item-label>
              <q-radio class="q-mt-sm" size="32px" dense color="primary" v-model="selectedSection" val="builder">
              </q-radio>
            </q-card-section>
          </q-card>
        </div>
        <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
          <q-card @click="selectedSection = 'owner'" :style="selectedSection === 'owner'? 'border-color: #7367F0':''"
                  class="no-shadow cursor-pointer q-pa-sm"
                  bordered>
            <q-card-section class="text-center">
              <Icon icon="tabler:diamond" style="color:grey;font-size: 28px"></Icon>
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                   class="text-subtitle1">Flat Amount
              </div>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="q-mt-sm" caption lines="2">
                Create a deal which offer uses some flat amount (i.e $5 OFF) on total.
              </q-item-label>
              <q-radio class="q-mt-sm" size="32px" dense color="primary" v-model="selectedSection" val="owner">
              </q-radio>
            </q-card-section>
          </q-card>
        </div>
        <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
          <q-card @click="selectedSection = 'broker'" :style="selectedSection === 'broker'? 'border-color: #7367F0':''"
                  class="no-shadow cursor-pointer q-pa-sm"
                  bordered>
            <q-card-section class="text-center">
              <Icon icon="tabler:briefcase" style="color:grey;font-size: 28px"></Icon>
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                   class="text-subtitle1">Prime member
              </div>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="q-mt-sm" caption lines="2">
                Create prime member only deal to encourage the prime members.
              </q-item-label>
              <q-radio class="q-mt-sm" size="32px" dense color="primary" v-model="selectedSection" val="broker">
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
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Discount</q-item-label>
              <q-item-label>
                <q-input v-model="selectedSection.discount" hint="Enter the discount percentage. 10 = 10%" outlined
                         dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Region</q-item-label>
              <q-item-label>
                <q-select color="primary" label-color="primary" hint="Select applicable regions for the deal." outlined
                          dense
                          v-model="selectedSection.region"
                          :options="['Asia', 'Europe', 'Africa', 'Australia', 'North America', 'South America']"/>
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
import topImg from '../../../assets/illustrations/sitting-girl-with-laptop.png';

export default {
  name: "DealType",
  data() {
    return {
      topImg,
      selectedSection: ref('builder'),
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
