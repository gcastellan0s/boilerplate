<template>
  <q-card bordered class="card_style no-shadow fit box q-pa-none q-ma-none">
    <q-card-section class="q-pb-none">
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="title" :class="$q.dark.isActive ? 'dark_text' : ''">Recent Transactions</div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="row q-pa-none">
      <q-table dense flat class="full-width" :rows="transaction_data" :columns="transaction_columns"
               hide-bottom :pagination="{rowsPerPage: 6}">
        <template v-slot:header="props">
          <q-tr :props="props" style="height: 40px">
            <q-th
              v-for="col in props.cols"
              :key="col.name"
              :props="props"
              class="text-weight-bold" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'"
              style="font-size: 13px"
            >
              {{ col.label }}
            </q-th>
          </q-tr>
        </template>
        <template v-slot:body-cell-Customer="props">
          <q-td :props="props">
            <q-item class="q-pa-none">
              <q-item-section avatar>
                <q-avatar rounded>
                  <img :src="props.row.avatar" alt="">
                </q-avatar>
              </q-item-section>

              <q-item-section>
                <q-item-label class="text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" style="font-size: 15px">{{
                    props.row.name
                  }}
                </q-item-label>
                <q-item-label class="" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Credit</q-item-label>
              </q-item-section>
            </q-item>
          </q-td>
        </template>
        <template v-slot:body-cell-Status="props">
          <q-td :props="props">
            <q-chip v-if="props.row.status === 'Rejected'" square
                    style="background-color: #ffe2dd;color: #f6907f;">{{ props.row.status }}
            </q-chip>
            <q-chip v-if="props.row.status === 'Verified'" square style="color:green;background-color: #cff3c7;">
              {{ props.row.status }}
            </q-chip>
            <q-chip v-if="props.row.status === 'Pending'" square
                    style="background-color: #f3f3f3;color: #737270;">{{ props.row.status }}
            </q-chip>
          </q-td>
        </template>
        <template v-slot:body-cell-Date="props">
          <q-td :props="props">
            <q-item class="q-pa-none">
              <q-item-section>
                <q-item-label class="text-weight-medium" style="font-size: 15px" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  Sent
                </q-item-label>
                <q-item-label class="" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">{{
                    props.row.date
                  }}</q-item-label>
              </q-item-section>
            </q-item>
          </q-td>
        </template>
      </q-table>
    </q-card-section>
  </q-card>
</template>
<script>
import aeIcon from '../../../assets/icons/payments/ae-icon.png'
import mastercardIcon from '../../../assets/icons/payments/mastercard-icon.png'
import visaIcon from '../../../assets/icons/payments/visa-icon.png'

const transaction_data = [
  {
    "name": '*1234',
    "amount": '+$2,010',
    "status": 'Verified',
    "avatar": visaIcon,
    "date": '20 Jun 2022'
  },
  {
    "name": '*5678',
    "status": 'Rejected',
    "amount": '-$1,200',
    "avatar": mastercardIcon,
    "date": '15 May 2022'
  },
  {
    "name": '*6789',
    "status": 'Verified',
    "amount": '+$800',
    "avatar": aeIcon,
    "date": '25 Apr 2022'
  },
  {
    "name": '*9876',
    "amount": '+$3,500',
    "status": 'Pending',
    "avatar": visaIcon,
    "date": '10 Mar 2022'
  },
  {
    "name": '*9876',
    "status": 'Rejected',
    "amount": '-$450',
    "avatar": visaIcon,
    "date": '10 Mar 2022'
  }
];
const transaction_columns = [
  {name: 'Customer', label: 'CARD', field: 'name', sortable: false, align: 'left'},
  {name: 'Date', label: 'DATE', field: 'date', sortable: false, align: 'left'},
  {name: 'Status', label: 'STATUS', field: 'status', sortable: false, align: 'left'},
  {name: 'TREND', label: 'TREND', field: 'amount', sortable: false, align: 'left'},
];
export default {
  name: "CRMLastTransaction",
  data() {
    return {
      transaction_data,
      transaction_columns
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
</style>
