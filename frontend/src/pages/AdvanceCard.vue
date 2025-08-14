<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <AnalyticsMonthlyCampaignState/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <CRMActiveProjects/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <AnalyticsMonthlyCampaignState/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <AnalyticsSalesByCountries/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <EcommerceEarning/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <CRMBrowserStates/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <EcommerceSalesByCountries/>
      </div>

      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <EcommerceTransactions/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <EcommercePopularProducts/>
      </div>


      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <CRMLastTransaction/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <CRMActivityTimeline/>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <AnalyticsWebsiteAnalytics/>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <EcommerceBestSeller/>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import AnalyticsSalesByCountries from "components/cards/Analytics/AnalyticsSalesByCountries.vue";
import AnalyticsMonthlyCampaignState from "components/cards/Analytics/AnalyticsMonthlyCampaignState.vue";
import AnalyticsWebsiteAnalytics from "components/carousel/AnalyticsWebsiteAnalytics.vue";
import CRMActiveProjects from "components/cards/CRM/CRMActiveProjects.vue";
import CRMBrowserStates from "components/cards/CRM/CRMBrowserStates.vue";
import EcommerceEarning from "components/cards/Ecommerce/EcommerceEarning.vue";
import EcommerceSalesByCountries from "components/cards/Ecommerce/EcommerceSalesByCountries.vue";
import EcommerceTransactions from "components/cards/Ecommerce/EcommerceTransactions.vue";
import EcommercePopularProducts from "components/cards/Ecommerce/EcommercePopularProducts.vue";
import CRMLastTransaction from "components/cards/CRM/CRMLastTransaction.vue";
import CRMActivityTimeline from "components/cards/CRM/CRMActivityTimeline.vue";
import EcommerceBestSeller from "components/cards/Ecommerce/EcommerceBestSeller.vue";

export default defineComponent({
  name: 'AdvanceCard',
  components: {
    EcommerceBestSeller,
    CRMActivityTimeline,
    CRMLastTransaction,
    EcommercePopularProducts,
    EcommerceTransactions,
    EcommerceSalesByCountries,
    EcommerceEarning,
    CRMBrowserStates,
    CRMActiveProjects,
    AnalyticsWebsiteAnalytics,
    AnalyticsMonthlyCampaignState,
    AnalyticsSalesByCountries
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
