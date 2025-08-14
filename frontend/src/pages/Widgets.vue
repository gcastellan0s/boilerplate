<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <AnalyticsEarningReportsWeeklyOverview/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <AnalyticsSupportTracker/>
      </div>

      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <CRMProjectStatus/>
      </div>

      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
        <CRMEarningReports/>
      </div>

      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <CRMSalesMonths/>
      </div>

      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
        <EcommerceRevenue/>
      </div>

      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <AnalyticsTotalEarning/>
      </div>

    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import AnalyticsEarningReportsWeeklyOverview
  from "components/cards/Analytics/AnalyticsEarningReportsWeeklyOverview.vue";
import AnalyticsSupportTracker from "components/cards/Analytics/AnalyticsSupportTracker.vue";
import AnalyticsTotalEarning from "components/cards/Analytics/AnalyticsTotalEarning.vue";
import CRMSalesMonths from "components/cards/CRM/CRMSalesMonths.vue";
import CRMProjectStatus from "components/cards/CRM/CRMProjectStatus.vue";
import CRMEarningReports from "components/cards/CRM/CRMEarningReports.vue";
import EcommerceRevenue from "components/cards/Ecommerce/EcommerceRevenue.vue";

export default defineComponent({
  name: 'Widgets',
  components: {
    EcommerceRevenue,
    CRMEarningReports,
    CRMProjectStatus,
    CRMSalesMonths,
    AnalyticsTotalEarning,
    AnalyticsSupportTracker,
    AnalyticsEarningReportsWeeklyOverview
  }
})
</script>

<style>
.subtitle {
  font-size: 1.375rem !important;
  font-weight: 500;
  line-height: 1.875rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
