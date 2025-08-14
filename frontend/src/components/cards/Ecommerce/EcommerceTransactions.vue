<template>
  <q-card class="card_style no-shadow fit q-pa-none q-ma-none" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="text-weight-medium title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Transactions
            </div>
          </q-item-label>
          <q-item-label>
            <div class="col-12 sub_title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Total 58 Transactions
              done in this Month
            </div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense class="text-grey-6" icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pa-sm">
      <q-list class="card-list">
        <q-item
          v-for="state in monthlyCampaignState"
          :key="state.title"
        >
          <q-item-section side>
            <q-avatar
              size="34" rounded
              :style="{'background-color':state.color}" :text-color="state.avatarColor"
            >
              <Icon :icon="state.avatarIcon"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ state.title }}
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">{{
                  state.sub_title
                }}
              </div>
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <span
              :class="`font-weight-medium text-${state.statsColor}`">
              <span class="font-weight-bold">{{ state.stats }}</span>
            </span>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
  </q-card>
</template>

<script>
import {Icon} from "@iconify/vue/dist/iconify";

export default {
  name: "EcommerceTransactions",
  components: {Icon},
  data() {
    return {
      data: {
        series: [{"data": [40, 95, 60, 45, 90, 50, 75]}],
        chartOptions: {
          "chart": {"type": "bar", "toolbar": {"show": false}},
          "tooltip": {"enabled": false},
          "plotOptions": {
            "bar": {
              "barHeight": "60%",
              "columnWidth": "60%",
              "startingShape": "rounded",
              "endingShape": "rounded",
              "borderRadius": 4,
              "distributed": true
            }
          },
          "grid": {"show": false, "padding": {"top": -20, "bottom": 0, "left": -10, "right": -10}},
          "colors": ["rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240, 1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)"],
          "dataLabels": {"enabled": false},
          "legend": {"show": false},
          "xaxis": {
            "categories": ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
            "axisBorder": {"show": false},
            "axisTicks": {"show": false},
            "labels": {"style": {"colors": "rgba(47,43,61,0.42)", "fontSize": "13px"}},
            "convertedCatToNumeric": false
          },
          "yaxis": {"labels": {"show": false}}
        },
      }
    }
  },
  computed: {
    monthlyCampaignState() {
      return [
        {
          avatarColor: 'primary',
          color: this.$q.dark.isActive ? '#3a3c64' : '#e8e7fd',
          avatarIcon: 'tabler-wallet',
          title: 'Starbucks Expense',
          sub_title: 'Transaction Type: Wallet',
          stats: '-$75',
          statsColor: 'negative',
        },
        {
          avatarColor: 'positive',
          color: this.$q.dark.isActive ? '#324b50' : '#e1f6e8',
          avatarIcon: 'tabler-browser-check',
          title: 'Add Money - Bank Transfer',
          sub_title: 'Transaction Type: Bank Transfer',
          stats: '+$480',
          statsColor: 'positive',
        },
        {
          avatarColor: 'negative',
          color: this.$q.dark.isActive ? '#42465a' : '#fde4e3',
          avatarIcon: 'tabler-brand-paypal',
          title: 'Client Payment - Paypal',
          sub_title: 'Transaction Type: Paypal',
          stats: '+$268',
          statsColor: 'negative',
        },
        {
          avatarColor: 'info',
          color: this.$q.dark.isActive ? '#314d63' : '#f1f1f2',
          avatarIcon: 'tabler-credit-card',
          title: 'iPhone 13 Purchase - Master Card',
          sub_title: 'Transaction Type: Master Card',
          stats: '-$699',
          statsColor: 'negative',
        },
        {
          avatarColor: 'secondary',
          color: this.$q.dark.isActive ? '#4e394b' : '#e1f8fc',
          avatarIcon: 'tabler-currency-dollar',
          title: 'Refund - Bank Transactions',
          sub_title: 'Transaction Type: Bank Transactions',
          stats: '+$98',
          statsColor: 'positive',
        },
        {
          avatarColor: 'positive',
          color: this.$q.dark.isActive ? '#314d63' : '#fde4e3',
          avatarIcon: 'tabler-brand-paypal',
          title: 'Client Payment - Paypal',
          sub_title: 'Transaction Type: Paypal',
          stats: '+$126',
          statsColor: 'positive',
        },
        {
          avatarColor: 'positive',
          color: this.$q.dark.isActive ? '#324b50' : '#e1f6e8',
          avatarIcon: 'tabler-browser-check',
          title: 'Pay Office Rent - Bank Transfer',
          sub_title: 'Transaction Type: Bank Transfer',
          stats: '-$1290',
          statsColor: 'negative',
        }
      ]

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
