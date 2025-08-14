<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row">
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <q-card square class="no-shadow q-pt-sm q-pl-md q-pb-lg full-height fit"
                style="border-right: 1px solid rgba(0, 0, 0, 0.12);">
          <q-card-section class="q-pa-none"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            <q-list dense padding>
              <q-item clickable @click="selectedListing = item.title,selected_index=index" class="q-mt-md cursor-pointer"
                      v-for="(item, index) in propertyListingSteps"
              >
                <q-item-section side class="q-pr-sm">
                  <q-avatar
                    size="40px"
                    rounded
                    :class="selectedListing === item.title ? 'bg-primary text-white' : $q.dark.isActive ? 'custom_bg_color text-grey-8' : 'bg-grey-3 text-grey-8'"
                    :style="selected_index > index ? {background:$q.dark.isActive ?'#353755 !important':'#f4f3fe !important',color:'#7367f0 !important'}:{}"
                  >
                    <Icon :icon="item.icon"/>
                  </q-avatar>
                </q-item-section>

                <q-item-section class="text-left q-ml-sm">
                  <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle2 text-weight-medium">
                    {{ item.title }}
                  </q-item-label>
                  <q-item-label class="text-caption" :class="$q.dark.isActive ?'dark_text':''">
                    {{ item.subtitle }}
                  </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
        <q-card square v-if="selectedListing === 'Personal Details'" class="no-shadow">
          <PersonalDetails/>
          <div class="q-px-lg q-pb-lg">
            <q-btn disabled="true" flat class="q-ml-sm q-mb-xs bg-grey-3 text-grey-7" icon="arrow_back" no-caps padding="xs md">Previous</q-btn>
            <q-btn color="primary" @click="selectedListing='Property Details';selected_index=1" class="q-mr-sm q-mb-xs float-right" icon-right="arrow_forward" no-caps padding="xs lg">Next</q-btn>
          </div>
        </q-card>
        <q-card square v-if="selectedListing === 'Property Details'" class="no-shadow">
          <PropertyDetails />
          <div class="q-px-lg q-pb-lg">
            <q-btn @click="selectedListing='Personal Details';selected_index=0" flat class="q-ml-sm q-mb-xs bg-grey-3 text-grey-7" icon="arrow_back" no-caps padding="xs md">Previous</q-btn>
            <q-btn color="primary" @click="selectedListing='Property Features';selected_index=2" class="q-mr-sm q-mb-xs float-right" icon-right="arrow_forward" no-caps padding="xs lg">Next</q-btn>
          </div>
        </q-card>
        <q-card square v-if="selectedListing === 'Property Features'" class="no-shadow">
          <PropertyFeatures/>
          <div class="q-px-lg q-pb-lg">
            <q-btn @click="selectedListing='Property Details';selected_index=1" flat class="q-ml-sm q-mb-xs bg-grey-3 text-grey-7" icon="arrow_back" no-caps padding="xs md">Previous</q-btn>
            <q-btn color="primary" @click="selectedListing='Property Area';selected_index=3" class="q-mr-sm q-mb-xs float-right" icon-right="arrow_forward" no-caps padding="xs lg">Next</q-btn>
          </div>
        </q-card>
        <q-card square v-if="selectedListing === 'Property Area'" class="no-shadow">
          <PropertyArea/>
          <div class="q-px-lg q-pb-lg">
            <q-btn @click="selectedListing='Property Features';selected_index=2" flat class="q-ml-sm q-mb-xs bg-grey-3 text-grey-7" icon="arrow_back" no-caps padding="xs md">Previous</q-btn>
            <q-btn color="primary" @click="selectedListing='Price Details';selected_index=4" class="q-mr-sm q-mb-xs float-right" icon-right="arrow_forward" no-caps padding="xs lg">Next</q-btn>
          </div>
        </q-card>
        <q-card square v-if="selectedListing === 'Price Details'" class="no-shadow">
          <PriceDetails />
          <div class="q-px-lg q-pb-lg">
            <q-btn @click="selectedListing='Property Area';selected_index=3" flat class="q-ml-sm q-mb-xs bg-grey-3 text-grey-7" icon="arrow_back" no-caps padding="xs md">Previous</q-btn>
            <q-btn color="green" class="q-mr-sm q-mb-xs float-right" icon-right="check" no-caps padding="xs lg">Submit</q-btn>
          </div>
        </q-card>
      </div>
    </div>
  </q-page>
</template>
<script>
import {defineComponent, ref} from 'vue';
import PersonalDetails from "components/cards/WizardExamples/PersonalDetails.vue";
import PropertyDetails from "components/cards/WizardExamples/PropertyDetails.vue";
import PropertyFeatures from "components/cards/WizardExamples/PropertyFeatures.vue";
import PropertyArea from "components/cards/WizardExamples/PropertyArea.vue";
import PriceDetails from "components/cards/WizardExamples/PriceDetails.vue";

export default defineComponent({
  name: 'PropertyListing',
  components: {PriceDetails, PropertyArea, PropertyFeatures, PropertyDetails, PersonalDetails},
  data() {
    return {
      selectedListing: ref("Personal Details"),
      propertyListingSteps: ref([
        {
          title: 'Personal Details',
          subtitle: 'Your Name/Email',
          icon: 'tabler-users',
        },
        {
          title: 'Property Details',
          subtitle: 'Property Type',
          icon: 'tabler-home',
        },
        {
          title: 'Property Features',
          subtitle: 'Bedrooms/Floor No',
          icon: 'tabler-bookmarks',
        },
        {
          title: 'Property Area',
          subtitle: 'covered Area',
          icon: 'tabler-map-pin',
        },
        {
          title: 'Price Details',
          subtitle: 'Expected Price',
          icon: 'tabler-currency-dollar',
        },
      ]),
      selected_index:ref(0)
    }
  }
})
</script>
<style>
.custom_bg_color {
  background: #383c53 !important;
  color: #aeb3ce !important;
}
</style>
