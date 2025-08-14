<template>
  <q-card class="no-shadow card_style q-mt-md" bordered>
    <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
      Billing Address
    </q-card-section>
    <q-card-section>
      <div class="row">
        <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Company Name</q-item-label>
              <q-item-label>
                <q-input v-model="billing_address.company_name" outlined dense></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Billing Email</q-item-label>
              <q-item-label>
                <q-input v-model="billing_address.billing_email" outlined dense></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Tax ID</q-item-label>
              <q-item-label>
                <q-input v-model="billing_address.tax_id" outlined dense></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">VAT Number</q-item-label>
              <q-item-label>
                <q-input v-model="billing_address.vat_number" outlined dense></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Phone Number</q-item-label>
              <q-item-label>
                <q-input v-model="billing_address.phone_number" outlined dense></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Country</q-item-label>
              <q-item-label>
                <q-input v-model="billing_address.country" outlined dense></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-md-12  col-lg-2 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Billing Address</q-item-label>
              <q-item-label>
                <q-input v-model="billing_address.billing_address" outlined dense></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">State</q-item-label>
              <q-item-label>
                <q-input v-model="billing_address.state" outlined dense></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Zip Code</q-item-label>
              <q-item-label>
                <q-input v-model="billing_address.zip_code" outlined dense></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
      </div>
    </q-card-section>
    <q-card-actions class="q-ml-sm q-mb-md" align="left">
      <q-btn class="card_style" color="primary" padding="sm lg" no-caps label="Save Changes"/>
      <q-btn class="q-ml-lg card_style" text-color="grey-8" color="grey-4" padding="sm lg" no-caps label="Reset"/>
    </q-card-actions>
  </q-card>
</template>

<script>
export default {
  name: "BillingAddress",
  data() {
    return {
      billing_address: {}
    }
  }
}
</script>
