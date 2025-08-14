<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-9 col-md-9 col-sm-12 col-xs-12">
        <InvoiceDetailsEdit/>
      </div>
      <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
        <InvoiceDetailsButtonsEdit/>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import InvoiceDetailsEdit from "components/cards/Invoice/InvoiceDetailsEdit.vue";
import InvoiceDetailsButtonsEdit from "components/cards/Invoice/InvoiceDetailsButtonsEdit.vue";

export default defineComponent({
  name: 'InvoiceList',
  components: {
    InvoiceDetailsEdit,
    InvoiceDetailsButtonsEdit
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
