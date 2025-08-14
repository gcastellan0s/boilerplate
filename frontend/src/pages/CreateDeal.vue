<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row">
      <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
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
                  <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'"
                                class="text-subtitle2 text-weight-medium">
                    {{ item.title }}
                  </q-item-label>
                  <q-item-label class="text-caption" :class="$q.dark.isActive ? 'dark_text' : ''">
                    {{ item.subtitle }}
                  </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-9 col-md-9 col-sm-12 col-xs-12">
        <q-card square v-if="selectedListing === 'Deal Type'" class="no-shadow">
          <DealType />
          <div class="q-px-lg q-pb-lg">
            <q-btn disabled="true" flat class="q-ml-sm q-mb-xs bg-grey-3 text-grey-7" icon="arrow_back" no-caps
                   padding="xs md">Previous
            </q-btn>
            <q-btn color="primary" @click="selectedListing='Deal Details';selected_index=1" class="q-mr-sm q-mb-xs float-right"
                   icon-right="arrow_forward" no-caps padding="xs lg">Next
            </q-btn>
          </div>
        </q-card>
        <q-card square v-if="selectedListing === 'Deal Details'" class="no-shadow">
          <DealDetails/>
          <div class="q-px-lg q-pb-lg">
            <q-btn @click="selectedListing='Deal Type';selected_index=0" flat class="q-ml-sm q-mb-xs bg-grey-3 text-grey-7"
                   icon="arrow_back" no-caps padding="xs md">Previous
            </q-btn>
            <q-btn color="primary" @click="selectedListing='Deal Usage';selected_index=2" class="q-mr-sm q-mb-xs float-right"
                   icon-right="arrow_forward" no-caps padding="xs lg">Next
            </q-btn>
          </div>
        </q-card>
        <q-card square v-if="selectedListing === 'Deal Usage'" class="no-shadow">
          <DealUsage />
          <div class="q-px-lg q-pb-lg">
            <q-btn @click="selectedListing='Deal Details';selected_index=1" flat class="q-ml-sm q-mb-xs bg-grey-3 text-grey-7"
                   icon="arrow_back" no-caps padding="xs md">Previous
            </q-btn>
            <q-btn color="primary" @click="selectedListing='Review & Complete';selected_index=3" class="q-mr-sm q-mb-xs float-right"
                   icon-right="arrow_forward" no-caps padding="xs lg">Next
            </q-btn>
          </div>
        </q-card>
        <q-card square v-if="selectedListing === 'Review & Complete'" class="no-shadow">
          <ReviewComplete/>
          <div class="q-px-lg q-pb-lg">
            <q-btn @click="selectedListing='Deal Usage';selected_index=2" flat class="q-ml-sm q-mb-xs bg-grey-3 text-grey-7"
                   icon="arrow_back" no-caps padding="xs md">Previous
            </q-btn>
            <q-btn color="green" class="q-mr-sm q-mb-xs float-right" icon-right="check" no-caps padding="xs lg">Submit
            </q-btn>
          </div>
        </q-card>
      </div>
    </div>
  </q-page>
</template>
<script>
import {defineComponent, ref} from 'vue';
import DealType from "components/cards/WizardExamples/DealType.vue";
import DealDetails from "components/cards/WizardExamples/DealDetails.vue";
import DealUsage from "components/cards/WizardExamples/DealUsage.vue";
import ReviewComplete from "components/cards/WizardExamples/ReviewComplete.vue";

export default defineComponent({
  name: 'CreateDeal',
  components: {DealType, ReviewComplete, DealUsage, DealDetails},
  data() {
    return {
      selectedListing: ref("Deal Type"),
      propertyListingSteps: ref([
        {
          title: 'Deal Type',
          subtitle: 'Choose type of deal',
          icon: 'tabler-users',
        },
        {
          title: 'Deal Details',
          subtitle: 'Provide deal details',
          icon: 'tabler-id',
        },
        {
          title: 'Deal Usage',
          subtitle: 'Limitations & Offers',
          icon: 'tabler-credit-card',
        },
        {
          title: 'Review & Complete',
          subtitle: 'Launch a deal',
          icon: 'tabler-checkbox',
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
