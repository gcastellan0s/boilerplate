<template>
  <div>
    <q-card bordered class="card_style no-shadow">
      <q-card-section class="text-center">
        <q-avatar>
          <Icon icon="tabler:home"/>
        </q-avatar>
      </q-card-section>
      <q-card-section class="text-center text-h6 q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Add New Address
      </q-card-section>
      <q-card-section class="text-center subtitle q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Ready to use form to collect user address data with validation and custom input support.
      </q-card-section>
      <q-card-section class="text-center">
        <q-btn text-color="white" color="primary" label="Show" @click="medium=true"
               class="card_style no-shadow" no-caps></q-btn>
      </q-card-section>
    </q-card>
    <q-dialog
      v-model="medium"
    >
      <q-card style="width: 600px; max-width: 80vw;" class="q-pa-lg">
        <q-card-section class="text-center">
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Add New Address</div>
          <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Add new address for express delivery
          </div>
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="medium=false"></q-btn>
        </q-card-section>

        <q-card-section class="q-pt-none row">
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12 q-pa-md">
            <div class="text-center cursor-pointer" :style="{'border': active_address==='home' ? '1px solid #7367f0 !important' : $q.dark.isActive ? '1px solid  #9ca0bb !important' : '1px solid  rgba(0, 0, 0, 0.12) !important'}" style="border-radius: 10px;"  @click="active_address='home'">
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1 q-mt-sm">
                <q-avatar>
                  <Icon :style="{'color': active_address==='home' ? '#7367f0' : ''}" icon="tabler:home"/>
                </q-avatar>
              </div>
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">Home</div>
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">Delivery Time (7am -
                9pm)
              </div>
              <div
                  :style="{'border': active_address==='home' ? '4px solid #7367F0' : '1px solid lightgrey'}"
                  class="inline-block q-my-md" style="border-radius: 50%;height: 15px;width: 15px;"></div>
            </div>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12 q-pa-md">
            <div class="text-center cursor-pointer" :style="{'border': active_address==='office' ? '1px solid #7367f0 !important' : $q.dark.isActive ? '1px solid  #9ca0bb !important' : '1px solid  rgba(0, 0, 0, 0.12) !important'}" style="border-radius: 10px;" @click="active_address='office'">
                  <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1 q-mt-sm">
                    <q-avatar>
                      <Icon :style="{'color': active_address==='office' ? '#7367f0' : ''}" icon="tabler:building"/>
                    </q-avatar>
                  </div>
                  <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">Office</div>
                  <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">Delivery Time (10am - 6pm)</div>
              <div
                  :style="{'border': active_address==='office' ? '4px solid #7367F0' : '1px solid lightgrey'}"
                  class="inline-block q-my-md" style="border-radius: 50%;height: 15px;width: 15px;"></div>
            </div>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Company Name</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.company_name" label="Card Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Email</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.email" label="Card Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Tax ID</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.tax_id" label="Card Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">VAT Number</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.vat_number" label="Vat Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Address
                </q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.phone" type="textarea" label="Address" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Contact</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.phone" label="Card Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section class="title">
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Country</q-item-label>
                <q-item-label>
                  <q-select
                    v-model="user_data.country"
                    :options="['India', 'USA', 'UK']"
                    label="Country"
                    outlined
                    dense
                  />
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">State</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.state" label="Card Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Zip Code</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.zip" label="Card Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
            <q-toggle v-model="user_data.billing_address" val="Use as a billing address?" class="q-ml-xs"
                      label="Use as a billing address?" :class="$q.dark.isActive ? 'dark_text' : ''"></q-toggle>
          </div>

        </q-card-section>


        <q-card-actions class="q-ml-sm q-mb-md q-pt-none" align="center">
          <q-btn class="card_style" color="primary" padding="sm lg" no-caps label="Submit"/>
          <q-btn class="q-ml-lg card_style" text-color="grey-8" color="grey-4" padding="sm lg" no-caps label="Cancel"/>
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
export default {
  name: "AddNewAddress",
  data() {
    return {
      medium: false,
      address: '',
      active_address:'home',
      user_data: {
        card_number: '',
        name: '',
        expiry: '',
        cvv: '',
        payment_method: false,
      }
    }
  }
}
</script>

<style scoped>

.subtitle {
  font-size: 0.9375rem !important;
  font-weight: 400;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
