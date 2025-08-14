<template>
  <q-card class="card_style" style="min-width: 580px">
    <q-card-section>
      <div class="row q-col-gutter-md q-px-sm">
        <div class="col-lg-7 col-md-7 col-xs-12 col-sm-12 q-pl-lg">
          <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1 text-weight-medium">Almost
            done! 🚀
          </div>
          <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-caption q-mt-md">Confirm
            your deal details information and submit to create it.
          </div>
          <div class="row q-col-gutter-xs q-mt-sm">
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6 text-subtitle2"
                 :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
              Deal Type
            </div>
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6 text-grey-7">
              Percentage
            </div>
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6 text-subtitle2"
                 :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
              Amount
            </div>
            <div class="col-md-6 col-lg-6 col-sm-12 col-xs-12 text-grey-7">
              25%
            </div>
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6 text-subtitle2"
                 :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
              Deal Code
            </div>
            <div class="col-md-6 col-lg-6 col-sm-12 col-xs-12 text-grey-7">
              <q-chip dense square color="orange-1" text-color="orange">
                25PEROFF
              </q-chip>
            </div>
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6 text-subtitle2"
                 :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
              Deal Title
            </div>
            <div class="col-md-6 col-lg-6 col-sm-12 col-xs-12 text-grey-7">
              Black friday sale, 25% OFF
            </div>
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-6 text-subtitle2"
                 :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
              Deal Duration
            </div>
            <div class="col-md-6 col-lg-6 col-sm-12 col-xs-12 text-grey-7">
              2021-07-14 to 2021-07-30
            </div>
          </div>
          <div class="q-mt-md">
            <q-toggle dense :class="$q.dark.isActive ? 'dark_text' : ''"
                      v-model="selectedDeal.isConfirmedDealDetails" label="I have confirmed the deal details."/>
          </div>
        </div>
        <div class="col-lg-5 col-md-5 col-xs-12 col-sm-12">
          <q-card class="no-shadow cursor-pointer q-pa-none"
                  bordered>
            <q-card-section class="q-pa-none">
              <div class="flex flex-center q-pt-md q-pb-none">
                <img style="width: 160px;" :src="rightImg" alt="John's Avatar"/>
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>
<script>
import {ref} from "vue";
import rightImg from '../../../assets/illustrations/standingGirlImg.png';

export default {
  name: "ReviewComplete",
  data() {
    return {
      rightImg,
      selectedDeal: ref({isConfirmedDealDetails: false})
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
