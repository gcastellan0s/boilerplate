<template>
  <q-card class="no-shadow card_style  fit q-pa-md" bordered>
    <q-card-section>
      <div class="title text-h6" :class="$q.dark.isActive ? 'dark_text' : ''">Collapsible Section</div>
    </q-card-section>

    <q-list class="rounded-borders">
      <q-expansion-item class="overflow-auto" default-opened
                        label="Delivery Address" style="border-radius: 5px !important;border: 1px solid grey" :header-class="$q.dark.isActive ? 'dark_text text-subtitle1' : 'text-subtitle1'"
      >
        <div class="row">
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">First Name</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.first_name" label="First Name" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Phone No
                </q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.phone" type="number" label="Phone No" outlined dense></q-input>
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
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Pincode</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.pincode" label="Pincode" type="number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Landmark</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.landmark" label="Landmark" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">City</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.city" label="City" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">State</q-item-label>
                <q-item-label>
                  <q-select
                    outlined dense
                    v-model="user_data.state"
                    :options="['Gujarat','California']"
                    stack-label
                  >
                  </q-select>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Address Type</q-item-label>
                <q-item-label>
                  <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="user_data.address_type" val="Home (All day delivery)"
                           label="Home (All day delivery)"></q-radio>
                  <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="user_data.address_type" val="Office (Delivery between 10 AM - 5 PM)"
                           label="Office (Delivery between 10 AM - 5 PM)"></q-radio>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
        </div>
        <q-card-actions align="left" class="q-ml-sm">

          <q-btn @click="" class="" color="primary" padding="sm lg" no-caps label="Submit"/>
          <q-btn @click="" flat class="" :style="{'background-color':$q.dark.isActive ?'#42465a' : '#f1f1f2','color':$q.dark.isActive ?'#a6a8ac' : '#a8aaae'}" padding="sm lg" no-caps
             label="Reset"/>
        </q-card-actions>
      </q-expansion-item>

      <q-expansion-item class="overflow-auto q-mt-sm" :header-class="$q.dark.isActive ? 'dark_text text-subtitle1' : 'text-subtitle1'"
                        label="Payment Method" style="border-radius: 5px !important;border: 1px solid grey"
      >
        <div class="row">

          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Address Type</q-item-label>
                <q-item-label>
                  <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="user_data.payment_method" val="Credit/Debit/ATM Card"
                           label="Credit/Debit/ATM Card"></q-radio>
                  <q-radio :class="$q.dark.isActive ? 'dark_text' : ''" v-model="user_data.payment_method" val="Cash On Delivery"
                           label="Cash On Delivery"></q-radio>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12"
               v-if="user_data.payment_method==='Credit/Debit/ATM Card'"></div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12" v-if="user_data.payment_method==='Credit/Debit/ATM Card'">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Card Number</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.card_number" label="Card Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12"
               v-if="user_data.payment_method==='Credit/Debit/ATM Card'"></div>

          <div class="col-lg-2 col-md-2 col-xs-12 col-sm-12" v-if="user_data.payment_method==='Credit/Debit/ATM Card'">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Name</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.name" label="Name" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-2 col-md-2 col-xs-12 col-sm-12" v-if="user_data.payment_method==='Credit/Debit/ATM Card'">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Expiry
                </q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.expiry" type="number" label="Expiry" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-2 col-md-2 col-xs-12 col-sm-12" v-if="user_data.payment_method==='Credit/Debit/ATM Card'">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">CVV
                </q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.cvv" label="CVV" type="number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>

        </div>
        <q-card-actions align="left" class="q-ml-sm">

          <q-btn @click="" class="" color="primary" padding="sm lg" no-caps label="Place Order"/>
          <q-btn @click="" flat class="" :style="{'background-color':$q.dark.isActive ?'#42465a' : '#f1f1f2','color':$q.dark.isActive ?'#a6a8ac' : '#a8aaae'}" padding="sm lg" no-caps
             label="Cancel"/>
        </q-card-actions>
      </q-expansion-item>
    </q-list>
  </q-card>
</template>

<script>
export default {
  name: "CollapsibleSection",
  data() {
    return {
      user_data: {
        rember: false
      }
    }
  }
}
</script>

<style scoped>

.title {
  line-height: 1.25rem;
}
</style>
