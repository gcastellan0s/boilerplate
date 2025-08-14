<template>
  <q-card bordered class="card_style no-shadow fit box q-pa-none q-ma-none">
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-weight-medium title">Recent devices
            </div>
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="row q-pa-none">
      <q-table flat class="full-width" :table-class="$q.dark.isActive ?'dark_text':'text-grey-8'" :rows="transaction_data" :columns="transaction_columns"
               hide-bottom :pagination="{rowsPerPage: 6}">
        <template v-slot:header="props">
          <q-tr :props="props" style="height: 40px">
            <q-th
              v-for="col in props.cols"
              :key="col.name"
              :props="props"
              :class="$q.dark.isActive ?'dark_text':'text-grey-7'"
              class="text-weight-bold"
              style="font-size: 13px"
            >
              {{ col.label }}
            </q-th>
          </q-tr>
        </template>
        <template v-slot:body-cell-browser="props">
          <q-td :props="props">
            <q-item class="q-pa-none">
              <q-item-section avatar class="q-pr-none">
                <q-avatar :text-color="props.row.color" size="50px" class="q-pl-none q-ml-none">
                  <Icon :icon="props.row.icon"/>
                </q-avatar>
              </q-item-section>

              <q-item-section>
                <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" style="font-size: 15px">{{
                    props.row.browser
                  }}
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-td>
        </template>
      </q-table>
    </q-card-section>
  </q-card>
</template>
<script>
const transaction_data = [
  {
    browser: ' Chrome on Windows',
    icon: 'tabler-brand-windows',
    color: 'info',
    device: 'HP Spectre 360',
    location: 'Switzerland',
    activity: '10, July 2021 20:07',
  },
  {
    browser: 'Chrome on iPhone',
    icon: 'tabler-device-mobile',
    color: 'negative',
    device: 'iPhone 12x',
    location: 'Australia',
    activity: '13, July 2021 10:10',
  },
  {
    browser: 'Chrome on Android',
    icon: 'tabler-brand-android',
    color: 'positive',
    device: 'Oneplus 9 Pro',
    location: 'Dubai',
    activity: '14, July 2021 15:15',
  },
  {
    browser: 'Chrome on MacOS',
    icon: 'tabler-brand-apple',
    color: 'secondary',
    device: 'Apple iMac',
    location: 'India',
    activity: '16, July 2021 16:17',
  },
  {
    browser: 'Chrome on Windows',
    icon: 'tabler-brand-windows',
    color: 'info',
    device: 'HP Spectre 360',
    location: 'Switzerland',
    activity: '20, July 2021 21:01',
  },
  {
    browser: 'Chrome on Android',
    icon: 'tabler-brand-android',
    color: 'positive',
    device: 'Oneplus 9 Pro',
    location: 'Dubai',
    activity: '20, July 2021 21:01',
  },
];
const transaction_columns = [
  {name: 'browser', label: 'BROWSER', field: 'browser', sortable: false, align: 'left'},
  {name: 'device', label: 'DEVICE', field: 'device', sortable: false, align: 'left'},
  {name: 'location', label: 'LOCATION', field: 'location', sortable: false, align: 'left'},
  {name: 'recent_activity', label: 'RECENT ACTIVITY', field: 'activity', sortable: false, align: 'left'},
];
export default {
  name: "UserRecentDevices",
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
