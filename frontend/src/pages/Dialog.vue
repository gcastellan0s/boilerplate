<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <BasicDialog/>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <PersistentDialog/>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <ScrollableDialog/>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <NestingDialog/>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <Overflowed/>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <FullscreenDialog/>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <FormDialog/>
      </div>
    </div>
  </q-page>
</template>

<script>
import BasicDialog from "components/cards/Dialog/BasicDialog.vue";
import PersistentDialog from "components/cards/Dialog/PersistentDialog.vue";
import ScrollableDialog from "components/cards/Dialog/ScrollableDialog.vue";
import NestingDialog from "components/cards/Dialog/NetsingDialog.vue";
import Overflowed from "components/cards/Dialog/OverflowedDialog.vue";
import FullscreenDialog from "components/cards/Dialog/FullscreenDialog.vue";
import FormDialog from "components/cards/Dialog/FormDialog.vue";

export default {
  name: "Dialog",
  components: {FormDialog, FullscreenDialog, Overflowed, NestingDialog, ScrollableDialog, PersistentDialog, BasicDialog},
}
</script>
