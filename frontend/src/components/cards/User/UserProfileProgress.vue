<template>
  <div class="row q-col-gutter-lg">
    <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
      <q-card class="shadow_custom q-py-sm q-pa-none q-ma-none">
        <q-card-section class="q-pa-none">
          <q-item dense class="q-pt-sm q-pl-md q-pb-none">
            <q-item-section>
              <q-item-label>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-weight-medium title">
                  <q-chip dense square color="deep-purple-1" class="q-pa-md text-weight-medium"
                          text-color="primary">Active
                  </q-chip>
                </div>
              </q-item-label>
            </q-item-section>
            <q-item-section side class="q-px-none inline-block">
              <span class="text-primary text-h5"><sup class="text-subtitle1">$</sup>99</span>/ month
            </q-item-section>
          </q-item>
          <q-card-section class="q-py-none q-pl-md q-mt-sm"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            <q-option-group
               :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
              class="text-subtitle1"
              :options="radioOptions"
              type="radio"
              v-model="plan"
            />
          </q-card-section>
          <q-card-section>
            <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">Days</span>
            <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="float-right text-subtitle1">26 of 30 Days</span>
            <q-linear-progress rounded size="10px"
                               :value="0.70" class="inline-block text-primary"
            />
            <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="text-subtitle1">4 days remaining</span>
          </q-card-section>
          <q-card-actions class="q-pl-lg text-center q-pb-md">
            <q-btn @click="isUpgrade=true" padding="8px 15px" color="primary" no-caps label="Upgrade Plan"
                   class="q-mr-sm">
            </q-btn>
            <q-btn padding="8px 15px" flat class="text-grey-7 bg-grey-3" no-caps label="Update">
            </q-btn>
          </q-card-actions>
        </q-card-section>
      </q-card>
    </div>
    <Profile :isUpgrade="isUpgrade" @close="isUpgrade=false" />
  </div>
</template>

<script>
import avatar1 from '../../../assets/avatars/avatar-1.png'
import {ref} from 'vue';
import Profile from "components/cards/Dialog/Profile.vue";

export default {
  name: "UserProfileProgress",
  components: {Profile},
  data() {
    return {
      avatar1,
      selectedPlan: ref('standard'),
      isUpgrade: ref(false),
      plan: ref(null),
      radioOptions: ref([
        {label: '10 Users', value: '10_users', size: "xs"},
        {label: 'Up to 10GB storage', value: '10gb_storage', size: "xs"},
        {label: 'Basic Support', value: 'basic_support', size: "xs"}
      ])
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
