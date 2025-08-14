<template>
  <div style="height: 100%">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card flat class="shadow_custom">
          <q-card-section class="row q-pa-none">
            <div class="row full-width q-pa-lg" style="border-bottom: 1px solid lightgrey;">
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                   class="col-md-12 col-lg-12 col-xs-12 col-sm-12 q-mb-lg text-weight-medium title">Search
                Filter
              </div>
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                   class="col-md-4 col-lg-4 col-xs-12 col-sm-12 q-pr-md">
                <span>Select Role</span>
                <q-select color="primary" label-color="primary" outlined dense
                          v-model="role"
                          :options="['Admin', 'Author', 'Editor', 'Maintainer', 'Subscriber']"/>
              </div>
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                   class="col-md-4 col-lg-4 col-xs-12 col-sm-12 q-pr-md">
                <span>Select Plan</span>
                <q-select color="primary" label-color="primary" outlined dense
                          v-model="plan"
                          :options="['Basic', 'Company', 'Enterprise', 'Team']"/>
              </div>
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                   class="col-md-4 col-lg-4 col-xs-12 col-sm-12 q-pr-md">
                <span>Select Status</span>
                <q-select color="primary" label-color="primary" outlined dense
                          v-model="status"
                          :options="['Pending', 'Active', 'Inactive']"/>
              </div>
            </div>
            <q-separator/>
            <q-table :title-class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" title-class="text-h6"
                     title="Sales Invoices" flat class="full-width"
                     :rows="getData"
                     :columns="columns"
                     :filter="filter"
                     :table-class="$q.dark.isActive ? 'dark_text' : 'text-grey-8 list_title'"
                     :pagination="{rowsPerPage: 10}">
              <template v-slot:header="props">
                <q-tr :props="props" style="height: 60px">
                  <q-th
                    v-for="col in props.cols"
                    :key="col.name"
                    :props="props"
                    :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'"
                    class="text-weight-bold"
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

                <q-input style="width: 35%" outlined dense debounce="300" v-model="filter" placeholder="Search">
                  <template v-slot:append>
                    <q-icon name="search"/>
                  </template>
                </q-input>
                <q-btn flat class="text-grey-6 bg-grey-3 q-ml-md" no-caps padding="sm lg" icon="desktop_windows">
                  Export
                </q-btn>
                <q-btn @click="addNewUser=true" color="primary" class="q-ml-md" no-caps padding="sm lg" icon="add"> Add
                  New User
                </q-btn>
              </template>
              <template v-slot:body-cell-user="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <q-list class="card-list">
                    <q-item class="q-pl-none">
                      <q-item-section side>
                        <q-avatar
                          size="34"
                          class="text-body2"
                          style="padding-left: 1px;padding-top: 1px;"
                        >
                          <img :src="props.row.avatar" alt=""/>
                        </q-avatar>
                      </q-item-section>

                      <q-item-section>
                        <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
                          {{ props.row.fullName }}
                          <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
                            {{ props.row.email }}
                          </div>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </q-td>
              </template>
              <template v-slot:body-cell-action="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <Icon style="font-size: 20px" class="q-mr-md cursor-pointer" icon="tabler:trash" alt="Avatar"/>
                  <Icon style="font-size: 20px" class="q-mr-md cursor-pointer" icon="tabler:edit" alt="Avatar"/>
                  <span>
                    <Icon style="font-size: 20px" icon="tabler:dots-vertical" class="cursor-pointer" alt="Avatar"/>
                    <q-menu>
                      <q-list bordered>
                        <q-item clickable>
                          <q-item-section>
                            <Icon icon="tabler:eye" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                                  style="font-size: 22px"></Icon>
                          </q-item-section>

                          <q-item-section :class="$q.dark.isActive ? 'dark_text' : ''">View</q-item-section>
                        </q-item>
                        <q-item clickable>
                          <q-item-section>
                            <Icon icon="tabler:pencil" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                                  style="font-size: 24px"></Icon>
                          </q-item-section>

                          <q-item-section :class="$q.dark.isActive ? 'dark_text' : ''">Edit</q-item-section>
                        </q-item>
                        <q-item clickable>
                          <q-item-section>
                            <Icon icon="tabler:trash" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                                  style="font-size: 22px"></Icon>
                          </q-item-section>

                          <q-item-section :class="$q.dark.isActive ? 'dark_text' : ''">Delete</q-item-section>
                        </q-item>
                      </q-list>
                    </q-menu>
                  </span>
                </q-td>
              </template>
              <template v-slot:body-cell-role="props">
                <q-td :props="props">
                  <span class="text-capitalize">
                    <q-avatar size="md" class="q-mr-sm" square
                              style="border-radius: 50px"
                              :style="{'background-color':props.row.color}" :text-color="props.row.avatarColor"
                    >
                <Icon :icon="props.row.roleIcon" alt="Avatar"/>
              </q-avatar>{{ props.row.role }}
                        </span>
                </q-td>
              </template>
              <template v-slot:body-cell-status="props">
                <q-td :props="props">
                  <q-chip v-if="props.row.status === 'inactive'" square
                          style="background-color: #f1f1f2;color: #a8aaae;">{{ props.row.status }}
                  </q-chip>
                  <q-chip v-if="props.row.status === 'active'" square style="color:#27c670;background-color: #e1f6e8;">
                    {{ props.row.status }}
                  </q-chip>
                  <q-chip v-if="props.row.status === 'pending'" square
                          style="background-color: #ffefe2;color: #ff9f43;">{{ props.row.status }}
                  </q-chip>
                </q-td>
              </template>

            </q-table>
          </q-card-section>
        </q-card>
      </div>
    </div>
    <q-dialog
      v-model="addNewUser"
      full-height
      position="right"
    >
      <q-card class="column q-px-md full-height" style="width: 400px">
        <q-card-section class="q-pb-none">
          <q-item dense class="q-py-sm q-px-none">
            <q-item-section>
              <q-item-label>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-weight-medium title">Add User
                </div>
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-btn rounded @click="addNewUser=false" unelevated flat color="grey-4" dense class="text-grey-6"
                     icon="close"/>
            </q-item-section>
          </q-item>
        </q-card-section>

        <q-card-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="col q-mt-none q-pt-none">
          <div class="q-pt-md q-pb-xs">Full Name</div>
          <q-input outlined dense v-model="objAddUser.fullName"/>

          <div class="q-pt-md q-pb-xs">Email</div>
          <q-input outlined dense v-model="objAddUser.email"></q-input>

          <div class="q-pt-md q-pb-xs">Company</div>
          <q-input outlined dense v-model="objAddUser.company"></q-input>

          <div class="q-pt-md q-pb-xs">Country</div>
          <q-input outlined dense v-model="objAddUser.country"></q-input>

          <div class="q-pt-md q-pb-xs">Contact</div>
          <q-input type="number" outlined dense v-model="objAddUser.contact"></q-input>

          <div class="q-pt-md q-pb-xs">Select Role</div>
          <q-select style="margin: auto;" color="primary" label-color="primary" outlined dense
                    v-model="objAddUser.role"
                    :options="['Admin','Author', 'Editor', 'Maintainer', 'Subscriber']"/>

          <div class="q-pt-md q-pb-xs">Select Plan</div>
          <q-select style="margin: auto;" color="primary" label-color="primary" outlined dense
                    v-model="objAddUser.plan"
                    :options="['Basic','Company', 'Enterprise', 'Team']"/>

          <div class="q-pt-md q-pb-xs">Select Status</div>
          <q-select style="margin: auto;" color="primary" label-color="primary" outlined dense
                    v-model="objAddUser.statu"
                    :options="['Active', 'Inactive', 'Pending']"/>

          <div class="q-py-lg">
            <q-btn unelevated color="primary" class="" no-caps padding="8px 16px">Submit</q-btn>
            <q-btn @click="addNewUser=false" unelevated color="grey-3" text-color="grey-8" class="q-ml-md" no-caps
                   padding="8px 16px">Cancel
            </q-btn>
          </div>
        </q-card-section>

      </q-card>
    </q-dialog>
  </div>
</template>

<script>
import {ref} from "vue";
import avt3 from '../../../assets/avatars/avatar-3.png'
import avt2 from '../../../assets/avatars/avatar-2.png'
import avt1 from '../../../assets/avatars/avatar-1.png'
import avt4 from '../../../assets/avatars/avatar-4.png'

export default {
  name: "UserTable",
  components: {
    avt4,
    avt3,
    avt2,
    avt1
  },
  data() {
    return {
      select_status: ref('Select Status'),
      select_show_per_page: ref('10'),
      objAddUser: ref({}),
      addNewUser: ref(false),
      role: ref(''),
      plan: ref(''),
      status: ref(''),
      filter: ref(''),
      columns: ([
        {
          name: "user",
          align: "left",
          label: "USER",
          field: "fullName",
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
          name: "plan",
          required: true,
          label: "PLAN",
          align: "left",
          field: "currentPlan",
          sortable: true
        },
        {
          name: "billing",
          align: "left",
          label: "BILLING",
          field: "billing",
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
      ])
    }
  },
  computed: {
    getData() {
      return [
        {
          "id": 50,
          "roleIcon": "tabler:edit",
          "roleIconColor": "blue",
          "fullName": "John Doe",
          "company": "Tech Innovators",
          "role": "Administrator",
          "country": "China",
          "contact": "(397) 294-5153",
          "email": "johndoe@company.com",
          "currentPlan": "Company",
          "status": "Active",
          "avatar": avt2,
          "billing": "Manual - Credit Card",
          "avatarColor": "primary",
          "color": this.$q.dark.isActive ? "#3a3c64" : "#e8e7fd",
          "tasksDone": 1230,
          "projectsDone": 568,
          "taxId": "Tax-8894",
          "language": "English"
        },
        {
          "id": 49,
          "roleIcon": "tabler:circle-check",
          "roleIconColor": "orange",
          "fullName": "Alice Smith",
          "company": "Innovate Labs",
          "role": "Subscriber",
          "country": "Sweden",
          "contact": "(694) 676-1275",
          "email": "alicesmith@email.com",
          "currentPlan": "Team",
          "status": "Inactive",
          "avatar": avt4,
          "billing": "Auto Debit",
          "avatarColor": "negative",
          "color": this.$q.dark.isActive ? "#42465a" : "#fde4e3"
        },
        {
          "id": 48,
          "roleIcon": "tabler:device-laptop",
          "roleIconColor": "grey",
          "fullName": "Robert Johnson",
          "company": "Tech Solutions",
          "role": "Administrator",
          "country": "Ukraine",
          "contact": "(344) 262-7270",
          "email": "robertjohnson@email.com",
          "currentPlan": "Basic",
          "status": "Pending",
          "avatar": avt3,
          "billing": "Manual - Credit Card",
          "avatarColor": "warning",
          "color": this.$q.dark.isActive ? "#51454a" : "#ffefe2"
        },
        {
          "id": 47,
          "roleIcon": "tabler:device-laptop",
          "roleIconColor": "grey",
          "fullName": "Eva Green",
          "company": "Data Analysts Ltd",
          "role": "Administrator",
          "country": "China",
          "contact": "(478) 199-0020",
          "email": "evagreen@email.com",
          "currentPlan": "Basic",
          "status": "Active",
          "avatar": avt1,
          "billing": "Manual - Credit Card",
          "avatarColor": "info",
          "color": this.$q.dark.isActive ? "#314d63" : "#e1f8fc"
        },
        {
          "id": 46,
          "roleIcon": "tabler:chart-pie-2",
          "roleIconColor": "purple",
          "fullName": "Michael Jordan",
          "company": "Analytics Pro",
          "role": "Maintainer",
          "country": "Poland",
          "contact": "(200) 586-2264",
          "email": "michaeljordan@email.com",
          "currentPlan": "Enterprise",
          "status": "Pending",
          "avatar": avt3,
          "billing": "Auto Debit",
          "avatarColor": "positive",
          "color": this.$q.dark.isActive ? "#324b50" : "#e1f6e8"
        },
        {
          "id": 45,
          "roleIcon": "tabler:circle-check",
          "roleIconColor": "orange",
          "fullName": "Sophia Lee",
          "company": "Tech Innovators",
          "role": "Subscriber",
          "country": "China",
          "contact": "(659) 385-6808",
          "email": "sophialee@email.com",
          "currentPlan": "Team",
          "status": "Pending",
          "avatar": avt2,
          "billing": "Manual - Paypal",
          "color": this.$q.dark.isActive ? "#51454a" : "#ffefe2",
          "avatarColor": "warning"
        },
        {
          "id": 44,
          "roleIcon": "tabler:user",
          "roleIconColor": "green",
          "fullName": "David Williams",
          "company": "Creative Minds",
          "role": "Author",
          "country": "Guatemala",
          "contact": "(531) 758-8335",
          "email": "davidwilliams@email.com",
          "currentPlan": "Team",
          "status": "Active",
          "avatar": avt1,
          "billing": "Auto Debit",
          "avatarColor": "negative",
          "color": this.$q.dark.isActive ? "#42465a" : "#fde4e3"
        },
        {
          "id": 43,
          "roleIcon": "tabler:device-laptop",
          "roleIconColor": "grey",
          "fullName": "Olivia Martin",
          "company": "Innovate Tech",
          "role": "Administrator",
          "country": "Indonesia",
          "contact": "(242) 952-0916",
          "email": "oliviamartin@email.com",
          "currentPlan": "Basic",
          "status": "Inactive",
          "avatar": avt2,
          "billing": "Manual - Credit Card",
          "avatarColor": "info",
          "color": this.$q.dark.isActive ? "#314d63" : "#e1f8fc"
        },
        {
          "id": 42,
          "roleIcon": "tabler:edit",
          "roleIconColor": "blue",
          "fullName": "Christopher Brown",
          "company": "Mybuzz PVT LTD",
          "role": "Editor",
          "country": "Indonesia",
          "contact": "(323) 175-6741",
          "email": "chrisbrown@email.com",
          "currentPlan": "Team",
          "status": "Inactive",
          "avatar": avt4,
          "billing": "Manual - Credit Card",
          "color": this.$q.dark.isActive ? "#51454a" : "#ffefe2",
          "avatarColor": "warning"
        },
        {
          "id": 41,
          "roleIcon": "tabler:chart-pie-2",
          "roleIconColor": "purple",
          "fullName": "Emma White",
          "company": "Dazzlesphere PVT LTD",
          "role": "Maintainer",
          "country": "Haiti",
          "contact": "(315) 329-3578",
          "email": "emmawhite@email.com",
          "currentPlan": "Team",
          "status": "Pending",
          "avatar": avt2,
          "billing": "Manual - Cash",
          "avatarColor": "negative",
          "color": this.$q.dark.isActive ? "#42465a" : "#fde4e3"
        }
      ]


    }
  }
}
</script>

<style>
.list_title {
  font-size: 0.9375rem !important;
}

.q-table tbody td {
  font-size: 0.9375rem !important;
  text-transform: capitalize;
}

.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}
</style>
