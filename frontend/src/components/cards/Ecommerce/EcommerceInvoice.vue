<template>
  <div style="height: 100%">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card bordered class="no-shadow card_style">
          <q-card-section class="row q-pa-none">
            <q-table :title-class="$q.dark.isActive ? 'dark_text' : 'text-grey-7 text-h6'" title="Sales Invoices" flat
                     class="full-width card_style"
                     :rows="data"
                     :columns="columns"
                     :filter="filter"
                     :pagination="{rowsPerPage: 6}">
              <template v-slot:header="props">
                <q-tr :props="props" style="height: 60px">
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
              <template v-slot:top-left="props">
                <span class="text-subtitle1 q-pr-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">Show</span>
                <q-select style="width: 80px;margin: auto;" color="primary" label-color="primary" outlined dense
                          v-model="select_show_per_page"
                          :options="['10', '25', '50', '100']"/>
                <q-btn color="primary" class="q-ml-md" no-caps padding="sm lg" icon="add"> Create Invoice</q-btn>


              </template>
              <template v-slot:top-right="props">

                <q-input style="width: 50%" :class="$q.screen.lt.lg?'q-mt-md':''" outlined dense debounce="300"
                         v-model="filter" placeholder="Search">
                  <template v-slot:append>
                    <q-icon name="search"/>
                  </template>
                </q-input>
                <q-select style="width: 170px;" class="q-pl-sm"
                          :class="$q.screen.lt.lg?'q-mt-md':''+ ($q.dark.isActive ? ' dark_text' : 'text-grey-7')"
                          color="primary" label-color="primary" outlined dense
                          v-model="select_status"
                          :options="['Select Status', 'Downloaded', 'Draft','Paid', 'Partial Payment', 'Past Due', 'Sent']"/>
              </template>


              <template v-slot:body-cell-invoice_id="props">
                <q-td :props="props" class="text-primary cursor-pointer">
                  <span style="font-size: 16px">{{ props.row.invoice_id }}</span>
                </q-td>
              </template>
              <template v-slot:body-cell-amount="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <span style="font-size: 16px">{{ props.row.amount }}</span>
                </q-td>
              </template>
              <template v-slot:body-cell-invoice_date="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <div style="font-size: 16px;">{{ props.row.invoice_date }}</div>
                </q-td>
              </template>
              <template v-slot:body-cell-action="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <q-btn flat dense @click="deleteRow(props.row)">
                    <q-avatar size="30px">
                      <Icon icon="tabler:trash"/>
                    </q-avatar>

                  </q-btn>
                  <q-btn flat dense>
                    <q-avatar size="30px">
                      <Icon icon="tabler:eye"/>
                    </q-avatar>
                  </q-btn>
                  <q-btn flat dense>
                    <q-avatar size="30px">
                      <Icon icon="tabler:dots-vertical"/>
                    </q-avatar>
                    <q-menu anchor="bottom middle" self="top middle">
                      <q-list>
                        <q-item>
                          <q-item-section side>
                            <q-avatar size="30px">
                              <Icon icon="tabler:download"/>
                            </q-avatar>
                          </q-item-section>
                          <q-item-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Download
                          </q-item-section>
                        </q-item>
                        <q-item to="/invoice_edit">

                          <q-item-section side>
                            <q-avatar size="30px">
                              <Icon icon="tabler:pencil"/>
                            </q-avatar>
                          </q-item-section>
                          <q-item-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Edit</q-item-section>
                        </q-item>
                        <q-item>
                          <q-item-section side>
                            <q-avatar size="30px">
                              <Icon icon="tabler:copy"/>
                            </q-avatar>
                          </q-item-section>
                          <q-item-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Duplicate
                          </q-item-section>
                        </q-item>
                      </q-list>
                    </q-menu>
                  </q-btn>
                </q-td>
              </template>
              <template v-slot:body-cell-status="props">
                <q-td :props="props">
                  <q-avatar
                    class="q-ml-md"
                    size="30px" round
                    :style="{'background-color':props.row.color}" :text-color="props.row.avatarColor"
                  >
                    <Icon :icon="props.row.avatarIcon"/>
                    <q-tooltip :class="$q.dark.isActive ?'bg-dark':''">
                      <div class="text-grey-8">
                        <div class="text-weight-bold" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                          {{ props.row.status }}
                        </div>
                        <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Balance :
                          {{ props.row.amount }}
                        </div>
                        <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Due Date :
                          {{ props.row.due_date }}
                        </div>
                      </div>
                    </q-tooltip>
                  </q-avatar>
                </q-td>
              </template>

            </q-table>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: "EcommerceTransactions",
  data() {
    return {
      select_status: 'Select Status',
      select_show_per_page: '10',
      filter: '',
      columns: [
        {
          name: "invoice_id",
          align: "left",
          label: "ID",
          field: "invoice_id",
          sortable: true
        },
        {
          name: "status",
          required: true,
          label: "ACCOUNT",
          align: "left",
          field: "status",
          sortable: true
        },
        {
          name: "amount",
          align: "left",
          label: "TOTAL",
          field: "amount",
          sortable: true
        },
        {
          name: "invoice_date",
          align: "left",
          label: "ISSUED DATE",
          field: "invoice_date",
          sortable: true
        },
        {
          name: "action",
          align: "left",
          label: "ACTIONS",
          field: "action",
          sortable: true
        }
      ]
    }
  },
  computed: {

    data() {
      return [
  {
    invoice_id: "#4321",
    account: "Kiley Ibbotson",
    amount: "$1900",
    invoice_type: "One-time",
    status: "Active",
    invoice_date: "09-02-2019",
    due_date: "10-02-2019",
    avatarColor: 'primary',
    color: this.$q.dark.isActive ? '#3a3c64' : '#e8e7fd',
    avatarIcon: 'tabler:mail',
    title: 'Starbucks Wallet Expense',
    sub_title: 'Transaction Type: Wallet',
    stats: '-$75',
    statsColor: 'negative',
  },
  {
    invoice_id: "#4322",
    account: "Leslie Tecklenburg",
    amount: "$1200",
    avatarIcon: 'tabler:chart-pie',
    invoice_type: "One-time",
    status: "Active",
    invoice_date: "03-25-2019",
    due_date: "04-25-2019",
    avatarColor: 'negative',
    color: this.$q.dark.isActive ? '#42465a' : '#fde4e3',
    title: 'Chart-Pie Transaction',
    sub_title: 'Transaction Type: Chart-Pie',
    stats: 'No Stats Available',
    statsColor: 'neutral',
  },
  {
    invoice_id: "#4323",
    account: "Lia Whitledge",
    avatarIcon: 'tabler:arrow-down-circle',
    amount: "$1550",
    invoice_type: "One-time",
    status: "Active",
    invoice_date: "03-18-2019",
    due_date: "04-18-2019",
    color: this.$q.dark.isActive ? '#51454a' : '#ffefe2',
    avatarColor: 'warning',
    title: 'Arrow-Down-Circle Transaction',
    sub_title: 'Transaction Type: Arrow-Down-Circle',
    stats: 'No Stats Available',
    statsColor: 'neutral',
  },
  {
    invoice_id: "#4324",
    account: "Sam Wileman",
    avatarIcon: 'tabler:device-floppy',
    amount: "$1800",
    invoice_type: "One-time",
    status: "Inactive",
    invoice_date: "04-09-2019",
    due_date: "05-09-2019",
    avatarColor: 'info',
    color: this.$q.dark.isActive ? '#314d63' : '#e1f8fc',
    title: 'Device-Floppy Transaction',
    sub_title: 'Transaction Type: Device-Floppy',
    stats: 'No Stats Available',
    statsColor: 'neutral',
  },
  {
    invoice_id: "#4325",
    account: "Edgar Colmer",
    avatarIcon: 'tabler:alert-circle',
    amount: "$1000",
    invoice_type: "One-time",
    status: "Active",
    invoice_date: "09-03-2019",
    due_date: "10-03-2019",
    avatarColor: 'positive',
    color: this.$q.dark.isActive ? '#324b50' : '#e1f6e8',
    title: 'Alert-Circle Transaction',
    sub_title: 'Transaction Type: Alert-Circle',
    stats: 'No Stats Available',
    statsColor: 'neutral',
  },
  {
    invoice_id: "#4325",
    account: "Kaiden Rozelle",
    color: this.$q.dark.isActive ? '#51454a' : '#ffefe2',
    avatarColor: 'warning',
    avatarIcon: 'tabler:device-floppy',
    amount: "$1200",
    invoice_type: "One-time",
    status: "Active",
    invoice_date: "01-12-2019",
    due_date: "02-12-2019",
    title: 'Device-Floppy Transaction',
    sub_title: 'Transaction Type: Device-Floppy',
    stats: 'No Stats Available',
    statsColor: 'neutral',
  },
  {
    invoice_id: "#4326",
    account: "Leslie Stopher",
    amount: "$1500",
    invoice_type: "One-time",
    avatarColor: 'negative',
    color: this.$q.dark.isActive ? '#42465a' : '#fde4e3',
    avatarIcon: 'tabler:chart-pie',
    status: "Active",
    invoice_date: "04-15-2019",
    due_date: "05-15-2019",
    title: 'Chart-Pie Transaction',
    sub_title: 'Transaction Type: Chart-Pie',
    stats: 'No Stats Available',
    statsColor: 'neutral',
  },
  {
    invoice_id: "#4327",
    account: "Miguel Subasic",
    amount: "$2000",
    avatarColor: 'info',
    color: this.$q.dark.isActive ? '#314d63' : '#e1f8fc',
    avatarIcon: 'tabler:chart-pie',
    invoice_type: "One-time",
    status: "Active",
    invoice_date: "11-09-2019",
    due_date: "12-09-2019",
    title: 'Chart-Pie Transaction',
    sub_title: 'Transaction Type: Chart-Pie',
    stats: 'No Stats Available',
    statsColor: 'neutral',
  },
  {
    invoice_id: "#5010",
    account: "Reese Vandygriff",
    amount: "$1450",
    color: this.$q.dark.isActive ? '#51454a' : '#ffefe2',
    avatarColor: 'warning',
    avatarIcon: 'tabler:device-floppy',
    invoice_type: "One-time",
    status: "Inactive",
    invoice_date: "01-01-2019",
    due_date: "02-01-2019",
    title: 'Device-Floppy Transaction',
    sub_title: 'Transaction Type: Device-Floppy',
    stats: 'No Stats Available',
    statsColor: 'neutral',
  },
  {
    invoice_id: "#5011",
    account: "Griffin Troglen",
    amount: "$1200",
    avatarColor: 'info',
    color: this.$q.dark.isActive ? '#314d63' : '#e1f8fc',
    avatarIcon: 'tabler:chart-pie',
    invoice_type: "One-time",
    status: "Active",
    invoice_date: "04-12-2019",
    due_date: "06-12-2019",
    title: 'Chart-Pie Transaction',
    sub_title: 'Transaction Type: Chart-Pie',
    stats: 'No Stats Available',
    statsColor: 'neutral',
  },
  {
    invoice_id: "#5012",
    account: "Zachary Wehrley",
    amount: "$1400",
    avatarColor: 'negative',
    color: this.$q.dark.isActive ? '#42465a' : '#fde4e3',
    avatarIcon: 'tabler:arrow-down-circle',
    invoice_type: "One-time",
    status: "Active",
    invoice_date: "10-09-2019",
    due_date: "11-09-2019",
    title: 'Arrow-Down-Circle Transaction',
    sub_title: 'Transaction Type: Arrow-Down-Circle',
    stats: 'No Stats Available',
    statsColor: 'neutral',
  },
  {
    invoice_id: "#5013",
    account: "Kyle Wahlert",
    amount: "$1200",
    invoice_type: "One-time",
    status: "Active",
    avatarColor: 'info',
    color: this.$q.dark.isActive ? '#314d63' : '#e1f8fc',
    avatarIcon: 'tabler:device-floppy',
    invoice_date: "01-02-2019",
    due_date: "02-02-2019",
    title: 'Device-Floppy Transaction',
    sub_title: 'Transaction Type: Device-Floppy',
    stats: 'No Stats Available',
    statsColor: 'neutral',
  },
  {
    invoice_id: "#5014",
    account: "John Subasic",
    amount: "$1234",
    invoice_type: "One-time",
    status: "Active",
    avatarColor: 'negative',
    color: this.$q.dark.isActive ? '#42465a' : '#fde4e3',
    avatarIcon: 'tabler:device-floppy',
    invoice_date: "07-06-2019",
    due_date: "08-06-2019",
    title: 'Device-Floppy Transaction',
    sub_title: 'Transaction Type: Device-Floppy',
    stats: 'No Stats Available',
    statsColor: 'neutral',
  }
]

    }
  }
}
</script>

<style>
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

.q-table__top {
  border-bottom: 1px solid lightgrey;
}
</style>
