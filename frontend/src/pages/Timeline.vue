<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <CRMActivityTimeline/>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <CRMActivityTimelineCards/>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <CRMActivityTimelineCards2/>
      </div>
    </div>
  </q-page>
</template>

<script>
import CRMActivityTimeline from "components/cards/CRM/CRMActivityTimeline.vue";
import CRMActivityTimelineCards from "components/cards/CRM/CRMActivityTimelineCards.vue";
import CRMActivityTimelineCards2 from "components/cards/CRM/CRMActivityTimelineCards2.vue";

export default {
  name: "Timeline",
  components: {CRMActivityTimelineCards2, CRMActivityTimelineCards, CRMActivityTimeline}
}
</script>
