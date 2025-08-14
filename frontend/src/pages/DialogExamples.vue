<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-md-4 col-lg-4 col-xs-12 col-sm-12">
        <ShareProject/>
      </div>
      <div class="col-md-4 col-lg-4 col-xs-12 col-sm-12">
        <AddNewCard/>
      </div>
      <div class="col-md-4 col-lg-4 col-xs-12 col-sm-12">
        <DialogPricing/>
      </div>
      <div class="col-md-4 col-lg-4 col-xs-12 col-sm-12">
        <ReferandEarn/>
      </div>
      <div class="col-md-4 col-lg-4 col-xs-12 col-sm-12">
        <AddNewAddress/>
      </div>
      <div class="col-md-4 col-lg-4 col-xs-12 col-sm-12">
        <Createapp/>
      </div>
      <div class="col-md-4 col-lg-4 col-xs-12 col-sm-12">
        <AuthenticationMethod/>
      </div>
      <div class="col-md-4 col-lg-4 col-xs-12 col-sm-12">
        <EditUserInfo/>
      </div>
    </div>
  </q-page>
</template>

<script>
import AddNewCard from "components/cards/Dialog/AddNewCard.vue";
import DialogPricing from "components/cards/Dialog/Pricing.vue";
import EditUserInfo from "components/cards/Dialog/EditUserInfo.vue";
import AddNewAddress from "components/cards/Dialog/AddNewAddress.vue";
import AuthenticationMethod from "components/cards/Dialog/AuthenticationMethod.vue";
import ShareProject from "components/cards/Dialog/ShareProject.vue";
import ReferandEarn from "components/cards/Dialog/ReferandEarn.vue";
import Createapp from "components/cards/Dialog/Crateapp.vue";

export default {
  name: "DialogExamples",
  components: {
    Createapp,
    ReferandEarn, ShareProject, AuthenticationMethod, AddNewAddress, EditUserInfo, DialogPricing, AddNewCard}
}
</script>
