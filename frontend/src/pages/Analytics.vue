<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <AnalyticsWebsiteAnalytics/>
      </div>

      <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
        <CardStatisticsVertical/>
      </div>
      <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
        <AnalyticsSalesOverview/>
      </div>


      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <AnalyticsSupportTracker/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <AnalyticsEarningReportsWeeklyOverview/>
      </div>

      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <AnalyticsSalesByCountries/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <AnalyticsMonthlyCampaignState/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <AnalyticsTotalEarning/>
      </div>

      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <AnalyticsSourceVisits/>
      </div>
      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
        <AnalyticsProjectTable/>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import AnalyticsWebsiteAnalytics from "components/carousel/AnalyticsWebsiteAnalytics.vue";
import CardStatisticsVertical from "components/cards/CardStatisticsVertical.vue";
import AnalyticsSalesOverview from "components/cards/Analytics/AnalyticsSalesOverview.vue";
import AnalyticsEarningReportsWeeklyOverview
  from "components/cards/Analytics/AnalyticsEarningReportsWeeklyOverview.vue";
import AnalyticsSupportTracker from "components/cards/Analytics/AnalyticsSupportTracker.vue";
import AnalyticsSalesByCountries from "components/cards/Analytics/AnalyticsSalesByCountries.vue";
import AnalyticsMonthlyCampaignState from "components/cards/Analytics/AnalyticsMonthlyCampaignState.vue";
import AnalyticsTotalEarning from "components/cards/Analytics/AnalyticsTotalEarning.vue";
import AnalyticsSourceVisits from "components/cards/Analytics/AnalyticsSourceVisits.vue";
import AnalyticsProjectTable from "components/cards/Analytics/AnalyticsProjectTable.vue";

export default defineComponent({
  name: 'Analytics',
  components: {
    AnalyticsProjectTable,
    AnalyticsSourceVisits,
    AnalyticsTotalEarning,
    AnalyticsMonthlyCampaignState,
    AnalyticsSupportTracker,
    AnalyticsEarningReportsWeeklyOverview,
    AnalyticsSalesOverview, CardStatisticsVertical, AnalyticsWebsiteAnalytics, AnalyticsSalesByCountries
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
