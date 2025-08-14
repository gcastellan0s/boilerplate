<template>
  <div style="height: 100%">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card flat class="shadow_custom">
          <q-card-section class="row q-pa-none">
            <q-table :title-class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" title-class="text-h6" title="Sales Invoices" flat class="full-width"
                     :rows="data"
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
                <q-btn color="primary" class="q-ml-md" no-caps padding="sm lg" icon="add"> Export</q-btn>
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
                          :color="props.row.avatarColor"
                        >
                          <img :src="props.row.avatar" alt=""/>
                        </q-avatar>
                      </q-item-section>

                      <q-item-section>
                        <q-item-label class="list_title">
                          {{ props.row.fullName }}
                          <div class="text-grey-6 text-caption">@{{ props.row.email }}</div>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </q-td>
              </template>
              <template v-slot:body-cell-action="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <Icon style="font-size: 20px" class="q-mr-md" icon="tabler:trash" alt="Avatar"/>
                  <Icon style="font-size: 20px" class="q-mr-md" icon="tabler:edit" alt="Avatar"/>
                  <Icon style="font-size: 20px" icon="tabler:dots-vertical" alt="Avatar"/>
                </q-td>
              </template>
              <template v-slot:body-cell-total="props">
                <q-td :props="props">
                  ${{props.row.total}}
                </q-td>
              </template>
              <template v-slot:body-cell-trendchart="props">
                <q-td :props="props">
                  <q-avatar size="md" class="q-mr-sm" :text-color="props.row.trendColor" square style="border-radius: 50px"
                      :color="props.row.trendColor + '-1'"
                    >
                <Icon :icon="props.row.trendIcon" alt="Avatar"/>
              </q-avatar>
                </q-td>
              </template>
              <template v-slot:body-cell-id="props">
                <q-td :props="props">
                  <span class="text-primary cursor-pointer">#{{props.row.total}}</span>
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
import {ref} from "vue";
import avt3 from '../../../assets/avatars/avatar-3.png'
import avt2 from '../../../assets/avatars/avatar-2.png'
import avt1 from '../../../assets/avatars/avatar-1.png'
import avt4 from '../../../assets/avatars/avatar-4.png'

export default {
  name: "UserInvoices",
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
      role: ref(''),
      plan: ref(''),
      status: ref(''),
      filter: ref(''),
      data: ref([{
        "id": 5036,
        "trendIcon": "tabler:chart-pie",
        "trendColor": "orange",
        "issuedDate": "2023-09-19",
        "client": {
          "address": "78083 Laura Pines",
          "company": "Richardson and Sons LLC",
          "companyEmail": "pwillis@cross.org",
          "country": "Bhutan",
          "contact": "(687) 660-2473",
          "name": "Andrew Burns"
        },
        "service": "Unlimited Extended License",
        "total": 3171,
        "avatar": "/src/assets/images/avatars/avatar-3.png",
        "invoiceStatus": "Paid",
        "balance": -205,
        "dueDate": "2023-09-25"
      }, {
        "id": 5035,
        "trendIcon": "tabler:device-floppy",
        "trendColor": "blue",
        "issuedDate": "2023-09-20",
        "client": {
          "address": "1770 Sandra Mountains Suite 636",
          "company": "Foster-Pham PLC",
          "companyEmail": "jamesjoel@chapman.net",
          "country": "Western Sahara",
          "contact": "(936) 550-1638",
          "name": "Dana Carey"
        },
        "service": "UI/UX Design & Development",
        "total": 4263,
        "avatar": "",
        "invoiceStatus": "Draft",
        "balance": 762,
        "dueDate": "2023-09-12"
      }, {
        "id": 5034,
        "trendIcon": "tabler:chart-pie",
        "trendColor": "orange",
        "issuedDate": "2023-09-10",
        "client": {
          "address": "2577 Pearson Overpass Apt. 314",
          "company": "Mason-Reed PLC",
          "companyEmail": "eric47@george-castillo.com",
          "country": "Paraguay",
          "contact": "(602) 336-9806",
          "name": "Tammy Sanchez"
        },
        "service": "Unlimited Extended License",
        "total": 4836,
        "avatar": "",
        "invoiceStatus": "Paid",
        "balance": 0,
        "dueDate": "2023-09-22"
      }, {
        "id": 5033,
        "trendIcon": "tabler:chart-pie",
        "trendColor": "green",
        "issuedDate": "2023-09-12",
        "client": {
          "address": "075 Smith Views",
          "company": "Jenkins-Rosales Inc",
          "companyEmail": "calvin07@joseph-edwards.org",
          "country": "Colombia",
          "contact": "(895) 401-4255",
          "name": "Lori Wells"
        },
        "service": "Template Customization",
        "total": 2869,
        "avatar": "/src/assets/images/avatars/avatar-4.png",
        "invoiceStatus": "Partial Payment",
        "balance": 0,
        "dueDate": "2023-09-22"
      }, {
        "id": 5032,
        "trendIcon": "tabler:info-circle",
        "trendColor": "red",
        "issuedDate": "2023-09-31",
        "client": {
          "address": "01871 Kristy Square",
          "company": "Yang, Hansen and Hart PLC",
          "companyEmail": "ywagner@jones.com",
          "country": "Germany",
          "contact": "(203) 601-8603",
          "name": "Richard Payne"
        },
        "service": "Template Customization",
        "total": 5181,
        "avatar": "",
        "invoiceStatus": "Past Due",
        "balance": 0,
        "dueDate": "2023-09-29"
      }, {
        "id": 5031,
        "trendIcon": "tabler:chart-pie",
        "trendColor": "green",
        "issuedDate": "2023-09-21",
        "client": {
          "address": "141 Adrian Ridge Suite 550",
          "company": "Stone-Zimmerman Group",
          "companyEmail": "john77@anderson.net",
          "country": "Falkland Islands (Malvinas)",
          "contact": "(612) 546-3485",
          "name": "Jennifer Summers"
        },
        "service": "Template Customization",
        "total": 3313,
        "avatar": "/src/assets/images/avatars/avatar-7.png",
        "invoiceStatus": "Partial Payment",
        "balance": 0,
        "dueDate": "2023-09-09"
      }, {
        "id": 5030,
        "trendIcon": "tabler:device-floppy",
        "trendColor": "blue",
        "issuedDate": "2023-09-07",
        "client": {
          "address": "3856 Mathis Squares Apt. 584",
          "company": "Byrd LLC PLC",
          "companyEmail": "jeffrey25@martinez-hodge.com",
          "country": "Congo",
          "contact": "(253) 230-4657",
          "name": "Justin Richardson"
        },
        "service": "Template Customization",
        "total": 5565,
        "avatar": "",
        "invoiceStatus": "Draft",
        "balance": 0,
        "dueDate": "2023-09-06"
      }, {
        "id": 5029,
        "trendIcon": "tabler:chart-pie",
        "trendColor": "orange",
        "issuedDate": "2023-09-29",
        "client": {
          "address": "49709 Edwin Ports Apt. 353",
          "company": "Sherman-Johnson PLC",
          "companyEmail": "desiree61@kelly.com",
          "country": "Macedonia",
          "contact": "(510) 536-6029",
          "name": "Nicholas Tanner"
        },
        "service": "Template Customization",
        "total": 3851,
        "avatar": "",
        "invoiceStatus": "Paid",
        "balance": 0,
        "dueDate": "2023-09-25"
      }, {
        "id": 5028,
        "trendIcon": "tabler:chart-pie",
        "trendColor": "orange",
        "issuedDate": "2023-09-18",
        "client": {
          "address": "86580 Sarah Bridge",
          "company": "Farmer, Johnson and Anderson Group",
          "companyEmail": "robertscott@garcia.com",
          "country": "Cameroon",
          "contact": "(775) 366-0411",
          "name": "Crystal Mays"
        },
        "service": "Template Customization",
        "total": 3325,
        "avatar": "",
        "invoiceStatus": "Paid",
        "balance": 361,
        "dueDate": "2023-09-02"
      }, {
        "id": 5027,
        "trendIcon": "tabler:circle-check",
        "trendColor": "grey",
        "issuedDate": "2023-09-13",
        "client": {
          "address": "86691 Mackenzie Light Suite 568",
          "company": "Deleon Inc LLC",
          "companyEmail": "gjordan@fernandez-coleman.com",
          "country": "Costa Rica",
          "contact": "(682) 804-6506",
          "name": "Mary Garcia"
        },
        "service": "Template Customization",
        "total": 2719,
        "avatar": "",
        "invoiceStatus": "Sent",
        "balance": 0,
        "dueDate": "2023-09-04"
      }]),
      columns: [
        {
          name: "id",
          align: "left",
          label: "#ID",
          field: "id",
          sortable: true
        },
        {
          name: "trendchart",
          required: true,
          label: "",
          align: "left",
          field: "role",
          sortable: true
        },
        {
          name: "total",
          required: true,
          label: "TOTAL",
          align: "left",
          field: "total",
          sortable: true
        },
        {
          name: "issueddate",
          align: "left",
          label: "DATE",
          field: "issuedDate",
          sortable: true
        },
        {
          name: "action",
          align: "center",
          label: "ACTIONS",
          field: "action",
          sortable: true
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
