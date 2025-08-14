<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
        <div class="row q-col-gutter-lg">
          <div class="col-lg-3 col-md-3 col-sm-6 col-xs-12">
            <CRMSales/>
          </div>
          <div class="col-lg-3 col-md-3 col-sm-6 col-xs-12">
            <CRMTotalSales/>
          </div>
          <div class="col-lg-3 col-md-3 col-sm-6 col-xs-12">
            <CRMTotalProfit/>
          </div>
          <div class="col-lg-3 col-md-3 col-sm-6 col-xs-12">
            <CRMSessions/>
          </div>
        </div>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <CRMRevenueGrowth/>
      </div>
      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
        <CRMEarningReports/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <CRMBrowserStates/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <CRMSalesMonths/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <CRMProjectStatus/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <CRMActiveProjects/>
      </div>
      <div class="col-lg-6 col-md-6x col-sm-12 col-xs-12">
        <CRMActivityTimeline/>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <CRMLastTransaction/>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import CRMSales from "components/cards/CRM/CRMSales.vue";
import CRMSessions from "components/cards/CRM/CRMSessions.vue";
import CRMTotalProfit from "components/cards/CRM/CRMTotalProfit.vue";
import CRMTotalSales from "components/cards/CRM/CRMTotalSales.vue";
import CRMEarningReports from "components/cards/CRM/CRMEarningReports.vue";
import CRMSalesMonths from "components/cards/CRM/CRMSalesMonths.vue";
import CRMRevenueGrowth from "components/cards/CRM/CRMRevenueGrowth.vue";
import CRMBrowserStates from "components/cards/CRM/CRMBrowserStates.vue";
import CRMProjectStatus from "components/cards/CRM/CRMProjectStatus.vue";
import CRMActiveProjects from "components/cards/CRM/CRMActiveProjects.vue";
import CRMActivityTimeline from "components/cards/CRM/CRMActivityTimeline.vue";
import CRMLastTransaction from "components/cards/CRM/CRMLastTransaction.vue";

export default defineComponent({
  name: 'Analytics',
  components: {
    CRMSessions,
    CRMTotalProfit,
    CRMTotalSales,
    CRMActiveProjects,
    CRMBrowserStates,
    CRMRevenueGrowth,
    CRMSalesMonths, CRMEarningReports, CRMSales, CRMProjectStatus, CRMActivityTimeline, CRMLastTransaction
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
