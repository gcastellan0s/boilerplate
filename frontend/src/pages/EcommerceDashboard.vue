<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12" style="height: 190px;">
        <EcommerceBestSeller/>
      </div>
      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
        <EcommerceStatistics/>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <div class="row q-col-gutter-lg">
          <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
            <div class="row q-col-gutter-lg">
              <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                <EcommerceProfit/>
              </div>
              <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                <EcommerceExpense/>
              </div>

              <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                <EcommerceLead/>
              </div>
            </div>
          </div>
          <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
            <EcommerceRevenue/>
          </div>
        </div>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <EcommercePopularProducts/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <EcommerceEarning/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <EcommerceSalesByCountries/>
      </div>
      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
        <EcommerceInvoice/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <EcommerceTransactions/>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import EcommerceBestSeller from "components/cards/Ecommerce/EcommerceBestSeller.vue";
import EcommerceStatistics from "components/cards/Ecommerce/EcommerceStatistics.vue";
import EcommerceExpense from "components/cards/Ecommerce/EcommerceExpense.vue";
import EcommerceProfit from "components/cards/Ecommerce/EcommerceProfit.vue";
import EcommerceRevenue from "components/cards/Ecommerce/EcommerceRevenue.vue";
import EcommerceLead from "components/cards/Ecommerce/EcommerceLead.vue";
import EcommerceEarning from "components/cards/Ecommerce/EcommerceEarning.vue";
import EcommercePopularProducts from "components/cards/Ecommerce/EcommercePopularProducts.vue";
import EcommerceTransactions from "components/cards/Ecommerce/EcommerceTransactions.vue";
import EcommerceSalesByCountries from "components/cards/Ecommerce/EcommerceSalesByCountries.vue";
import EcommerceInvoice from "components/cards/Ecommerce/EcommerceInvoice.vue";

export default defineComponent({
  name: 'EcommerceDashboard',
  components: {
    EcommerceStatistics,
    EcommerceBestSeller,
    EcommerceExpense,
    EcommerceProfit,
    EcommerceRevenue,
    EcommerceLead,
    EcommerceEarning,
    EcommercePopularProducts,
    EcommerceTransactions,
    EcommerceSalesByCountries,
    EcommerceInvoice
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
