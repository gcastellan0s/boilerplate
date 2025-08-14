<template>
  <div style="height: 100%">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card bordered class="no-shadow card_style">
          <q-card-section class="row q-pa-none">
            <q-table title-class="text-grey-7 text-h6" title="Sales Invoices" flat class="full-width card_style"
                     :rows="rows"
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
              <template v-slot:top-left="props">
                <q-select style="width: 80px;margin: auto;" color="primary" label-color="primary" outlined dense
                          v-model="select_show_per_page"
                          :options="['10', '25', '50', '100']"/>
              </template>
              <template v-slot:top-right="props">

                <q-input style="width: 50%" outlined dense debounce="300" v-model="filter" placeholder="Search User">
                  <template v-slot:append>
                    <q-icon name="search"/>
                  </template>
                </q-input>
                <q-select style="width: 170px;margin: auto;" color="primary" label-color="primary" outlined dense
                          v-model="select_role"
                          :options="['Select Role', 'Admin', 'Author','Editor', 'Maintainer', 'Subscriber']"/>
              </template>

              <template v-slot:body-cell-user_name="props">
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
                          {{ props.row.user_name }}
                          <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">{{ props.row.user_email }}</div>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </q-td>
              </template>
              <template v-slot:body-cell-role="props">
                <q-td :props="props">
                  <q-avatar
                    class=""
                    size="28px"
                    :style="$q.dark.isActive ? props.row.dark_css : props.row.light_css"
                  >
                    <Icon :icon="props.row.avatarIcon"/>
                  </q-avatar>
                  <span class="q-pl-sm list_title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ props.row.role }}</span>
                </q-td>
              </template>


              <template v-slot:body-cell-user_plan="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <div style="font-size: 16px;">{{ props.row.user_plan }}</div>
                </q-td>
              </template>
              <template v-slot:body-cell-user_billing="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <div style="font-size: 16px;">{{ props.row.user_billing }}</div>
                </q-td>
              </template>
              <template v-slot:body-cell-action="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <q-btn flat dense>
                    <q-avatar size="30px">
                      <Icon icon="tabler:edit"/>
                    </q-avatar>
                  </q-btn>

                  <q-btn flat dense @click="deleteRow(props.row)">
                    <q-avatar size="30px">
                      <Icon icon="tabler:trash"/>
                    </q-avatar>
                  </q-btn>

                  <q-btn flat dense>
                    <q-avatar size="30px">
                      <Icon icon="tabler:dots-vertical"/>
                    </q-avatar>
                    <q-menu anchor="bottom middle" self="top middle">
                        <q-list>
                        <q-item to="/user_view">
                          <q-item-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">View
                          </q-item-section>
                        </q-item>
                        <q-item>
                          <q-item-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Suspend
                          </q-item-section>
                        </q-item>
                      </q-list>
                    </q-menu>
                  </q-btn>
                </q-td>
              </template>
              <template v-slot:body-cell-status="props">
                <q-td :props="props">
                  <q-chip :style="{'background':props.row.statsColor,'color':props.row.statsForeColor}"
                          :color="props.row.statsColor" square>{{ props.row.status }}
                  </q-chip>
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
  name: "RolesTable",
  data() {
    return {
      select_role: 'Select Role',
      select_show_per_page: '10',
      filter: '',
      data: [
        {
          user_name: "Benedetto Rossiter",
          user_email: "brossiter15@craigslist.org",
          user_plan: "Team",
          user_billing: "Manual - Credit Card",
          role: "Editor",
          status: "Active",
          avatarColor: '#e1f8fc',
          avatarForeColor: '#04cfe7',
          avatarIcon: 'tabler:edit',
          statsColor: '#e1f6e8',
          statsForeColor: '#27c670',
          client_initials: 'BK',
          light_css:'color:#04cfe7;background-color:#e1f8fc',
          dark_css:'color:#04cfe7;background-color:#314d63'
        },
        {
          user_name: "Beverlie Krabbe",
          user_email: "bkrabbe1d@home.pl",
          user_plan: "Company",
          user_billing: "Manual - Credit Card",
          role: "Admin",
          status: "Active",
          avatarColor: '#e1f8fc',
          avatarForeColor: '#04cfe7',
          avatarIcon: 'tabler:edit',
          statsColor: '#e1f6e8',
          statsForeColor: '#27c670',
          client_initials: 'BK',
          light_css:'color:#7367f0;background-color:#e8e7fd',
          dark_css:'color:#7367f0;background-color:#3a3c64'
        },
        {
          user_name: "Paulie Durber",
          user_email: "pdurber1c@gov.uk",
          user_plan: "Team",
          user_billing: "Auto Debit",
          role: "Subscriber",
          status: "Inactive",
          avatarColor: '#ffefe2',
          avatarForeColor: '#ff9f43',
          avatarIcon: 'tabler:circle-check',
          statsColor: '#f1f1f2',
          statsForeColor: '#a8aaae',
          client_initials: 'PD',
          light_css:'color:#ff9f43;background-color:#ffefe2',
          dark_css:'color:#ff9f43;background-color:#51454a'
        },
        {
          user_name: "Saunder Offner",
          user_email: "soffner19@mac.com",
          user_plan: "Enterprise",
          user_billing: "Manual - Paypal",
          role: "Admin",
          status: "Pending",
          avatarColor: '#e8e7fd',
          avatarForeColor: '#7367f0',
          avatarIcon: 'tabler:device-laptop',
          statsColor: '#ffefe2',
          statsForeColor: '#ff9f43',
          client_initials: 'SO',
          light_css:'color:#ea5355;background-color:#fde4e3',
          dark_css:'color:#ea5355;background-color:#4e394b'
        }
      ],
      columns: [
        {
          name: "user_name",
          align: "left",
          label: "USER",
          field: "user_name",
          sortable: true
        },
        {
          name: "role",
          required: true,
          label: "ROLE",
          align: "left",
          field: "role",
          sortable: true
        },
        {
          name: "user_plan",
          required: true,
          label: "PLAN",
          align: "left",
          field: "user_plan",
          sortable: true
        },
        {
          name: "user_billing",
          required: true,
          label: "BILLING",
          align: "left",
          field: "user_billing",
          sortable: true
        },
        {
          name: "status",
          align: "left",
          label: "STATUS",
          field: "status",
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
  methods: {
    deleteRow(row) {
      this.data.splice(this.data.indexOf(row), 1)
    }
  },
  computed:{
    rows(){
      let self = this;
      return this.data.filter(function (item) {
        return self.select_role==='Select Role'?true:item.role==self.select_role;
      })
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
