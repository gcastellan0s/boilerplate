<template>
  <div>
    <q-card bordered class="card_style no-shadow">
      <q-card-section class="text-center">
        <q-avatar>
          <Icon icon="tabler:credit-card"/>
        </q-avatar>
      </q-card-section>
      <q-card-section class="text-center text-h6 q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Add New Card
      </q-card-section>
      <q-card-section class="text-center subtitle q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Quickly collect the credit card details, built in input mask and form validation support.

      </q-card-section>
      <q-card-section class="text-center">
        <q-btn text-color="white" color="primary" label="Show" @click="medium=true"
               class="card_style no-shadow" no-caps></q-btn>
      </q-card-section>
    </q-card>
    <q-dialog
      v-model="medium"
    >
      <q-card style="width: 500px; max-width: 80vw;" class="q-pa-lg">
        <q-card-section class="text-center">
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Add New Card</div>
          <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Add your saved card
            details
          </div>
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="medium=false"></q-btn>
        </q-card-section>

        <q-card-section class="q-pt-none row">
          <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Card Number</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.card_number" label="Card Number" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>

          <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Name</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.name" label="Name" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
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
          <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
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
          <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
            <q-toggle v-model="user_data.payment_method" val="Set as primary card" class="q-ml-xs"
                      label="Set as primary card" :class="$q.dark.isActive ?'dark_text':'text-grey-8'"></q-toggle>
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
  name: "AddNewCard",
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
