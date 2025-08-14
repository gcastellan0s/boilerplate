<template>
  <q-card class="shadow_custom box q-pa-none q-ma-none">
    <q-card-section class="q-px-lg">
      <q-btn @click="sendInvoiceModal=true" unelevated color="primary full-width" class="text-subtitle1"
             no-caps padding="xs lg">
        <q-avatar size="35px" class="q-pl-none q-ml-none">
          <Icon icon="tabler:send"/>
        </q-avatar>
        &nbsp;Send
        Invoice
      </q-btn>
      <div class="row q-col-gutter-xs">
        <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
          <q-btn unelevated color="grey-3 full-width" text-color="grey-7" class="text-subtitle1 q-mt-sm text-gery-8"
                 no-caps
                 padding="xs lg">
            Preview
          </q-btn>
        </div>
        <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12 ">
          <q-btn unelevated color="grey-3 full-width" text-color="grey-7" class="text-subtitle1 q-mt-sm" no-caps
                 padding="xs lg">Save
          </q-btn>
        </div>
      </div>
      <q-btn @click="addPaymentModal=true" unelevated color="primary full-width" class="text-subtitle1 q-mt-sm"
             no-caps
             padding="xs lg">
        <q-avatar size="35px" class="q-pl-none q-ml-none">
          <Icon icon="tabler:currency-dollar"/>
        </q-avatar>
        &nbsp;Add Payment
      </q-btn>
    </q-card-section>
  </q-card>
  <q-card flat class="q-mt-lg q-pa-none q-ma-none bg-transparent">

    <q-card-section>
      <div class="text-subtitle1 q-pb-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">Accept payments via</div>
      <q-select style="margin: auto;" color="primary" label-color="primary" outlined dense
                v-model="payment_type"
                :options="['Bank Account','Paypal', 'Credit/Debit Card', 'UPI Transfer']"/>

      <div class="row q-mt-lg text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
        <div class="q-mt-xs col-6">Payment Terms</div>
        <div class="col-6 text-right">
          <q-toggle v-model="toggle_payment_terms" color="primary"/>
        </div>
      </div>
      <div class="row text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
        <div class="q-mt-xs col-6">Client Notes</div>
        <div class="col-6 text-right">
          <q-toggle v-model="toggle_client_notes" color="primary"/>
        </div>
      </div>
      <div class="row text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
        <div class="q-mt-xs col-6">Payment Stub</div>
        <div class="col-6 text-right">
          <q-toggle v-model="toggle_payment_stub" color="primary"/>
        </div>
      </div>
    </q-card-section>
  </q-card>

  <q-dialog
    v-model="sendInvoiceModal"
    full-height
    position="right"
  >
    <q-card class="column full-height" style="width: 360px">
      <q-card-section>
        <q-item dense class="q-py-sm q-px-none">
          <q-item-section>
            <q-item-label>
              <div class="text-grey-8 text-weight-medium title">Send Invoice</div>
            </q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-btn @click="sendInvoiceModal=false" unelevated color="grey-4" dense class="text-grey-6" icon="close"/>
          </q-item-section>
        </q-item>
      </q-card-section>

      <q-card-section class="col q-pt-none text-grey-7">
        <div class="q-pb-xs q-pt-sm">From</div>
        <q-input outlined dense v-model="obj_send_invoice.from"></q-input>

        <div class="q-pt-md q-pb-xs">To</div>
        <q-input outlined dense v-model="obj_send_invoice.to"></q-input>

        <div class="q-pt-md q-pb-xs">Subject</div>
        <q-input outlined dense v-model="obj_send_invoice.subject"></q-input>

        <div class="q-pt-md q-pb-xs">Message</div>
        <q-input autogrow type="textarea" outlined dense v-model="obj_send_invoice.message"></q-input>

        <q-chip icon="attachment" label="Invoice Attached" square class="q-ml-none q-mt-md" color="indigo-1"
                text-color="primary"/>
        <div class="q-mt-md">
          <q-btn unelevated color="primary" class="" no-caps padding="xs lg">Send</q-btn>
          <q-btn @click="sendInvoiceModal=false" unelevated color="grey-3" text-color="grey-8" class="q-ml-md" no-caps
                 padding="xs lg">Cancel
          </q-btn>
        </div>
      </q-card-section>

    </q-card>
  </q-dialog>
  <q-dialog
    v-model="addPaymentModal"
    full-height
    position="right"
  >
    <q-card class="column full-height" style="width: 360px">
      <q-card-section>
        <q-item dense class="q-py-sm q-px-none">
          <q-item-section>
            <q-item-label>
              <div class="text-grey-8 text-weight-medium title">Add Payment</div>
            </q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-btn @click="addPaymentModal=false" unelevated color="grey-4" dense class="text-grey-6" icon="close"/>
          </q-item-section>
        </q-item>
      </q-card-section>

      <q-card-section class="col q-mt-lg q-pt-none text-grey-7">
        <div class="q-pb-xs q-mb-md bg-grey-3 q-pa-sm" style="border-radius: 5px">Invoice Balance:<span
          class="float-right text-weight-medium">$5000.00</span></div>
        <div class="q-pb-xs">Payment Amount</div>
        <q-input outlined dense v-model="obj_add_payment.payment_amount">
          <template v-slot:prepend>
            <q-icon name="attach_money"/>
          </template>
        </q-input>

        <div class="q-pt-md q-pb-xs">Payment Date</div>
        <q-input outlined dense v-model="obj_add_payment.payment_date"></q-input>

        <div class="q-pt-md q-pb-xs">Payment Method</div>
        <q-select style="margin: auto;" color="primary" label-color="primary" outlined dense
                  v-model="obj_add_payment.payment_method"
                  :options="['Select payment method','Cash', 'Bank Transfer', 'Debit Card', 'Credit Card','Paypal']"/>

        <div class="q-pt-md q-pb-xs">Internal Payment Note</div>
        <q-input autogrow type="textarea" outlined dense v-model="obj_add_payment.internal_payment_norte"></q-input>

        <div class="q-mt-md">
          <q-btn unelevated color="primary" class="" no-caps padding="xs lg">Send</q-btn>
          <q-btn @click="addPaymentModal=false" unelevated color="grey-3" text-color="grey-8" class="q-ml-md" no-caps
                 padding="xs lg">Cancel
          </q-btn>
        </div>
      </q-card-section>

    </q-card>
  </q-dialog>
</template>

<script>
export default {
  name: "InvoiceDetailsButtonsEdit",
  data() {
    return {
      sendInvoiceModal: false,
      toggle_payment_terms: true,
      toggle_payment_stub: false,
      toggle_client_notes: false,
      payment_type: 'Bank Account',
      obj_send_invoice: {
        from: 'shelbyComapny@email.com',
        to: 'qConsolidated@email.com',
        subject: 'Invoice of purchased Admin Templates',
        message: 'Dear Queen Consolidated,\n' +
          'Thank you for your business, always a pleasure to work with you!\n' +
          'We have generated a new invoice in the amount of $95.59\n' +
          'We would appreciate payment of this invoice by 05/11/2021\n'
      },
      addPaymentModal: false,
      obj_add_payment: {
        invoice_balance: '$5000.00',
        payment_amount: '100',
        payment_date: '2023-09-08',
        payment_method: 'Select payment method',
        internal_payment_norte: '\n\n'
      }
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

.list_title {
  font-size: 1.125rem !important;
  font-weight: 500;
  line-height: 1.5rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}
</style>
