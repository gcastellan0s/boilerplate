<template>
  <div class="fit">
    <q-card bordered class="card_style fit no-shadow">
      <q-card-section class="text-center">
        <q-avatar>
          <Icon icon="tabler:user"/>
        </q-avatar>
      </q-card-section>
      <q-card-section class="text-center text-h6 q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Edit User Info
      </q-card-section>
      <q-card-section class="text-center subtitle q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Enhance your application security by enabling two factor authentication.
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
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Edit User Information</div>
          <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Updating user details will receive a privacy audit.
          </div>
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="medium=false"></q-btn>
        </q-card-section>

        <q-card-section class="q-pt-none row">
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">First Name</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.first_name" label="Card Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Last Name</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.last_name" label="Card Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Billing Email</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.email" label="Card Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Status</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.status" label="Card Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Tax Id</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.tax_id" label="Card Number" outlined dense></q-input>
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
              <q-item-section>
                <q-item-label class="title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Language</q-item-label>
                <q-item-label>
                  <q-select
                    v-model="user_data.language"
                    :options="['English', 'Hindi', 'Marathi']"
                    label="Language"
                    outlined
                    dense
                  />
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
          <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
            <q-toggle v-model="user_data.billing_address" val="Use as a billing address?" class="q-ml-xs"
                      label="Use as a billing address?"></q-toggle>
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
  name: "EditUserInfo",
  data() {
    return {
      medium: false,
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
