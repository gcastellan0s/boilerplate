<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section class="q-pb-none">
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-weight-medium title">Payment Methods</div>
          </q-item-label>
        </q-item-section>
        <q-item-section side top>
          <q-item-label>
            <q-btn @click="addEditCard('add')" padding="4px 8px" icon="add" color="primary" no-caps label="Add Card"
                   class="q-mr-sm">
            </q-btn>
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-card-section>
    <div class="q-px-md q-pb-md">
      <q-card v-for="item in paymentMethods" class="box no-shadow q-mt-md card_style" bordered>
        <q-card-section>
          <q-item-section class="q-pt-sm">
              <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1 inline-block">
                <img style="width: 50px" :src="item.image" alt="Avatar"/>
                <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1 inline-block float-right">
                <q-btn @click="addEditCard('edit')" padding="8px 16px" flat color="primary" no-caps label="Edit"
                       class="bg-deep-purple-1 q-mr-sm"/>
                <q-btn padding="8px 12px" flat no-caps label="Delete" class="bg-grey-3 text-grey-7 q-mr-sm"/>
              </span>
              </span>
          </q-item-section>
          <q-item-section>
              <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1">
                {{ item.name }}<q-chip v-if="item.isPrimary" dense square color="deep-purple-1"
                                       class="text-weight-medium"
                                       text-color="deep-purple-6">Primary</q-chip>
              </span>
          </q-item-section>
          <q-item-section class="q-pt-sm">
              <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1 inline-block">
                **** **** **** {{ item.number }}
                <span :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-subtitle1 inline-block float-right">
                Card expires at {{ item.expiry }}
              </span>
              </span>
          </q-item-section>
        </q-card-section>
      </q-card>
    </div>
  </q-card>
  <q-dialog
    v-model="isDialogOpen"
  >
    <q-card class="card_style q-pa-lg" style="min-width: 580px">
      <q-card-section v-if="action === 'edit'" class="text-center">
        <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Edit Card
          <q-btn icon="close" v-close-popup class="float-right" flat dense></q-btn>
        </div>
        <div class="text-h6 q-mt-sm text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          Edit your saved card details
        </div>
      </q-card-section>
      <q-card-section v-if="action === 'add'" class="text-center">
        <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Add New Card
          <q-btn icon="close" v-close-popup class="float-right" flat dense></q-btn>
        </div>
        <div class="text-h6 q-mt-sm text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          Add your saved card details
        </div>
      </q-card-section>
      <q-card-section>
        <div class="row">
          <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12 q-mb-md">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Card Number</q-item-label>
                <q-item-label>
                  <q-input v-model="selected_card.cardNumber" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Name</q-item-label>
                <q-item-label>
                  <q-input v-model="selected_card.name" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-3 col-md-3 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Expiry</q-item-label>
                <q-item-label>
                  <q-input v-model="selected_card.expiry" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-3 col-md-3 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">CVV</q-item-label>
                <q-item-label>
                  <q-input v-model="selected_card.cvv" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12 q-pt-xs">
            <q-item class="q-py-none">
              <q-item-section class="q-py-none">
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <q-toggle size="36px" v-model="selected_card.setPrimary"/>
                  Set as primary card
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
        </div>
      </q-card-section>
      <q-card-actions align="center" class="q-mr-sm q-pt-none q-mb-none">
        <q-btn label="Submit" no-caps color="primary" padding="8px 16px" class="q-mr-sm" v-close-popup></q-btn>
        <q-btn flat label="Cancel" no-caps class="text-grey-6 bg-grey-3" padding="8px 16px" v-close-popup
               outline></q-btn>
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import {ref} from "vue";
import americanExpress from '../../../assets/icons/payments/american-express.png'
import mastercard from '../../../assets/icons/payments/mastercard.png'
import visa from '../../../assets/icons/payments/visa.png'

export default {
  name: "UserPaymentMethods",
  data() {
    return {
      isDialogOpen: ref(false),
      selected_card: ref({}),
      action: ref(""),
      paymentMethods: ref([
        {
          name: 'Tom McBride',
          number: '9865',
          expiry: '12/24',
          isPrimary: true,
          type: 'mastercard',
          cvv: '123',
          image: mastercard,
        },
        {
          name: 'Mildred Wagner',
          number: '5678',
          expiry: '02/24',
          isPrimary: false,
          type: 'visa',
          cvv: '456',
          image: visa,
        },
        {
          name: 'Lester Jennings',
          number: '0002',
          expiry: '08/20',
          isPrimary: false,
          type: 'visa',
          cvv: '456',
          image: americanExpress,
        },
      ])
    }
  },
  methods: {
    addEditCard(action) {
      this.action = action;
      if (action === 'add') {
        this.selected_card = {setPrimary: false};
      } else {
        this.selected_card = {cardNumber: '4851234567899865', name: 'Tom McBride', expiry: '12/24', cvv: '123', setPrimary: true};
      }
      this.isDialogOpen = true;
    }
  }
}
</script>

<style scoped>
.list_title {
  font-size: 0.9375rem;
}

.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}

.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}
</style>
