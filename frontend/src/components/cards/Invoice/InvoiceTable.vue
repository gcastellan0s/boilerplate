<template>
  <div style="height: 100%">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card bordered class="no-shadow card_style">
          <q-card-section class="row q-pa-none">
            <q-table title-class="text-grey-7 text-h6" title="Sales Invoices" flat class="full-width card_style"
                     :rows="rowsFiltered"
                     :columns="columns"
                     :filter="filter"
                     :pagination="{rowsPerPage: 10}">
              <template v-slot:header="props">
                <q-tr :props="props" style="height: 60px">
                  <q-th
                    v-for="col in props.cols"
                    :key="col.name" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'"
                    :props="props"
                    class=" text-weight-bold"
                    style="font-size: 13px"
                  >
                    <span v-if="col.label != ''">{{ col.label }}</span>
                    <span v-else><q-icon size="20px" color="grey" class="q-ml-md" name="trending_up"></q-icon></span>
                  </q-th>
                </q-tr>
              </template>
              <template v-slot:top-left="props" v-if="!$q.screen.lt.md">
                <span class="text-subtitle1 q-pr-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">Show</span>
                <q-select style="width: 80px;margin: auto;" color="primary" label-color="primary" outlined dense
                          v-model="select_show_per_page"
                          :options="['10', '25', '50', '100']"/>
                <q-btn @click="$router.push('/invoice_add')" color="primary" class="q-ml-md" no-caps padding="sm lg"
                       icon="add"> Create Invoice
                </q-btn>
              </template>
              <template v-slot:top-right="props" v-if="!$q.screen.lt.md">

                <q-input style="width: 50%" outlined dense debounce="300" v-model="filter" placeholder="Search Invoice">
                  <template v-slot:append>
                    <q-icon name="search"/>
                  </template>
                </q-input>
                <q-select style="width: 170px;margin: auto;" color="primary" label-color="primary" outlined dense
                          v-model="select_status"
                          :options="['Select Status', 'Downloaded', 'Draft','Paid', 'Partial Payment', 'Past Due', 'Sent']"/>
              </template>

              <template v-slot:top="props" v-if="$q.screen.lt.md">
                <div class="row q-col-gutter-sm">
                  <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
                    <span class="text-subtitle1 q-pr-sm"
                          :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">Show</span>
                    <q-select style="width: 80px;margin: auto;" class="float-right" color="primary"
                              label-color="primary" outlined dense
                              v-model="select_show_per_page"
                              :options="['10', '25', '50', '100']"/>
                  </div>
                  <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
                    <q-btn @click="$router.push('/invoice_add')" color="primary" class="q-ml-md float-right" no-caps
                           padding="sm lg"
                           icon="add"> Create Invoice
                    </q-btn>
                  </div>
                  <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
                    <q-input style="width: 50%" outlined dense debounce="300" v-model="filter" class="float-right"
                             placeholder="Search Invoice">
                      <template v-slot:append>
                        <q-icon name="search"/>
                      </template>
                    </q-input>
                  </div>
                  <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
                    <q-select style="width: 170px;margin: auto;" color="primary" class="float-right"
                              label-color="primary" outlined dense
                              v-model="select_status"
                              :options="['Select Status', 'Downloaded', 'Draft','Paid', 'Partial Payment', 'Past Due', 'Sent']"/>
                  </div>
                </div>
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
              <template v-slot:body-cell-client="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <q-list class="card-list">
                    <q-item class="q-pl-none">
                      <q-item-section side>
                        <q-avatar
                          size="34"
                          class="text-body2"
                          style="padding-left: 1px;padding-top: 1px;"
                          :style="$q.dark.isActive ? props.row.dark_css : props.row.light_css"
                        >
                          {{ props.row.client_initials }}
                        </q-avatar>
                      </q-item-section>

                      <q-item-section>
                        <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
                          {{ props.row.client_name }}
                          <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
                            {{ props.row.client_description }}
                          </div>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-list>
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
                  <q-btn flat dense to="/invoice_preview">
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
              <template v-slot:body-cell-balance="props">
                <q-td :props="props">
                  <q-chip v-if="props.row.balance=='paid'" dense class="text-green bg-green-1 q-pa-sm text-capitalize"
                          square>{{ props.row.balance }}
                  </q-chip>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" style="font-size: 16px;"
                        v-else>{{ props.row.balance }}</span>
                </q-td>
              </template>
              <template v-slot:body-cell-status="props">
                <q-td :props="props">
                  <q-avatar
                    class="q-ml-md"
                    size="30px"
                    :style="$q.dark.isActive ? props.row.dark_css : props.row.light_css"
                  >
                    <Icon :icon="props.row.avatarIcon"/>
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

import {useQuasar} from "quasar";

export default {
  name: "InvoiceTable",
  data() {
    const $q = useQuasar()
    return {
      $q,
      select_status: 'Select Status',
      select_show_per_page: '10',
      filter: '',
      columns: [
        {
          name: "invoice_id",
          align: "left",
          label: "#ID",
          field: "invoice_id",
          sortable: true
        },
        {
          name: "status",
          required: true,
          label: "",
          align: "left",
          field: "status",
          sortable: true
        },
        {
          name: "client",
          required: true,
          label: "CLIENT",
          align: "left",
          field: "client_name",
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
          name: "balance",
          align: "left",
          label: "BALANCE",
          field: "balance",
          sortable: true
        },
        {
          name: "action",
          align: "left",
          label: "ACTIONS",
          field: "action",
          sortable: true
        }
      ],
      rows: [
        {
          invoice_id: "#5431",
          amount: "$1,200",
          status: "Paid",
          invoice_date: "15 Sep 2021",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:circle-check',
          statsColor: 'positive',
          client_name: 'John Doe',
          client_description: 'Web Development',
          balance: 'paid',
          client_initials: 'JD',
        },
        {
          invoice_id: "#5432",
          amount: "$2,500",
          status: "Draft",
          invoice_date: "22 Oct 2021",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:circle-check',
          statsColor: 'positive',
          client_name: 'Jane Smith',
          client_description: 'Graphic Design',
          balance: 'unpaid',
          client_initials: 'JS',
        },
        {
          invoice_id: "#5433",
          amount: "$3,800",
          status: "Sent",
          invoice_date: "05 Nov 2021",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:arrow-down-circle',
          statsColor: 'positive',
          client_name: 'Alex Johnson',
          client_description: 'Mobile App Development',
          balance: '-$500',
          client_initials: 'AJ',
        },
        {
          invoice_id: "#5434",
          amount: "$1,000",
          status: "Downloaded",
          invoice_date: "12 Dec 2021",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:circle-check',
          statsColor: 'positive',
          client_name: 'Emily Davis',
          client_description: 'emily@example.com',
          balance: 'paid',
          client_initials: 'ED',
        },
      ]

    }
  },
  computed: {
    rows() {
      return this.rows
    },
    rowsFiltered() {
      let self = this;
      if (self.select_status != 'Select Status') {
        return self.rows.filter(function (item) {
          return item.status == self.select_status
        })
      } else {
        return self.rows;
      }
    }
  },
  methods: {
    deleteRow(row) {
      this.rows.splice(this.rows.indexOf(row), 1)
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
