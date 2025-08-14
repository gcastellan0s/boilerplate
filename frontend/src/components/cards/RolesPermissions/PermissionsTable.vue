<template>
  <div style="height: 100%">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card bordered class="no-shadow card_style">
          <q-card-section class="row q-pa-none">
            <q-table title-class="text-grey-7 text-h6" title="Sales Invoices" flat class="full-width card_style"
                     :rows="data"
                     :columns="columns"
                     :grid="mode==='grid'"
                     :hide-header="mode === 'grid'"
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

                <q-input style="width: 50%" outlined dense debounce="300" v-model="filter" placeholder="Search">
                </q-input>
                <q-btn color="primary" class="q-ml-md" no-caps padding="sm lg" @click="addPermissionModal=true">Add Permission</q-btn>
              </template>


              <template v-slot:body-cell-name="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <div style="font-size: 16px;">{{ props.row.name }}</div>
                </q-td>
              </template>

              <template v-slot:body-cell-assigned_to="props">
                <q-td :props="props">
                  <q-chip v-for="item in props.row.assigned_to" :style="{'background':item.bg_color,'color':item.color}"
                          :color="props.row.statsColor" square>{{ item.label }}
                  </q-chip>
                </q-td>
              </template>

              <template v-slot:body-cell-created_date="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <div style="font-size: 16px;">{{ props.row.created_date }}</div>
                </q-td>
              </template>

              <template v-slot:body-cell-action="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <Icon class="cursor-pointer" style="font-size: 20px" icon="tabler:edit"/>
                  <Icon class="cursor-pointer" style="font-size: 20px;margin-left: 12px;" icon="tabler:trash"/>
                </q-td>
              </template>

            </q-table>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </div>

  <q-dialog v-model="addPermissionModal" transition-show="scale" transition-hide="scale">
    <q-card class="q-px-lg" style="min-width: 600px">
      <q-card-section class="q-pt-md q-mt-sm">
          <div class="text-h6 text-center q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-9'">
            Add Permission
          </div>
          <div class="text-body2 text-center" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
            Add permission as per your requirements.
          </div>
          <div class="row q-mt-md">
            <div class="col-12">
              <div class="full-width full-height q-pa-md" :style="$q.dark.isActive ?{background:'#51454a','border-radius': '5px'}:{background: '#ffefe2','border-radius': '5px'}">
                <div class="row">
                  <div class="col-1">
                    <q-btn
                      padding="xs"
                      :style="{'background-color':$q.dark.isActive ?'#2f3349':'white'}"
                      flat
                      style="color: #ff9f43"
                      icon="info"
                    />
                  </div>
                  <div class="col-11 q-pl-sm" style="color: #ff9f43">
                    <div class="text-h6">Warning!</div>
                    <div class="text-subtitle1">
                        By editing the permission name, you might break the system permissions functionality. Please ensure you're absolutely certain before proceeding.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="text-subtitle1 text-grey-8 q-mt-md">
            <div class="row">
              <div class="col-10 q-pr-md q-mt-md">
                <q-item-label class="text-body2" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Permission Name</q-item-label>
                <q-input dense class="q-py-sm" v-model="permission_name" outlined label="Enter Permission Name"/>
              </div>
              <div class="col-2 q-pt-lg q-mt-md">
                <q-btn @click="addPermissionModal=false" padding="8px 15px" color="primary" no-caps label="Update" class="full-width q-mr-sm">
                </q-btn>
              </div>
            </div>
            <div class="q-my-md">
              <q-checkbox :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" dense v-model="set_score">Set as core permission</q-checkbox>
            </div>

          </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script>

export default {
  name: "PermissionsTable",
  data() {
    return {
      select_role: 'Select Role',
      select_show_per_page: '10',
      filter: '',
      data: [
        {
          name: "Management",
          assigned_to: [
                         {label:'Administrator', bg_color:'#e8e7fd', color:'#7367f0'}
                       ],
          created_date: "14 Apr 2021, 8:43 PM"
        },
        {
          name: "Manage Billing & Roles",
          assigned_to: [
                         {label:'Administrator', bg_color:'#e8e7fd', color:'#7367f0'}
                       ],
          created_date: "16 Sep 2021, 5:20 PM"
        },
        {
          name: "Add & Remove Users",
          assigned_to: [
                         {label:'Administrator', bg_color:'#e8e7fd', color:'#7367f0'},
                         {label:'Manager', bg_color:'#ffefe2', color:'#ff9f43'}
                       ],
          created_date: "14 Oct 2021, 10:20 AM"
        },
        {
          name: "Project Planning",
          assigned_to: [
                         {label:'Administrator', bg_color:'#e8e7fd', color:'#7367f0'},
                          {label:'Users', bg_color:'#e1f6e8', color:'#27c670'},
                          {label:'Support', bg_color:'#e1f8fc', color:'#04cfe7'}
                       ],
          created_date: "14 Oct 2021, 10:20 AM"
        },
        {
          name: "Client Communication",
          assigned_to: [
                         {label:'Administrator', bg_color:'#e8e7fd', color:'#7367f0'},
                         {label:'Manager', bg_color:'#ffefe2', color:'#ff9f43'}
                       ],
          created_date: "14 Oct 2021, 10:20 AM"
        },
        {
          name: "Manage Others' Tasks",
          assigned_to: [
                         {label:'Administrator', bg_color:'#e8e7fd', color:'#7367f0'},
                          {label:'Support', bg_color:'#e1f8fc', color:'#04cfe7'}
                       ],
          created_date: "04 Nov 2021, 11:45 AM"
        },
        {
          name: "Financial Management",
          assigned_to: [
                         {label:'Administrator', bg_color:'#e8e7fd', color:'#7367f0'},
                         {label:'Manager', bg_color:'#ffefe2', color:'#ff9f43'}
                       ],
          created_date: "14 Oct 2021, 10:20 AM"
        },
        {
          name: "Manage Email Sequences",
          assigned_to: [
                         {label:'Administrator', bg_color:'#e8e7fd', color:'#7367f0'},
                          {label:'Users', bg_color:'#e1f6e8', color:'#27c670'},
                          {label:'Support', bg_color:'#e1f8fc', color:'#04cfe7'}
                       ],
          created_date: "23 Aug 2021, 2:00 PM"
        }
      ],
      columns: [
        {
          name: "name",
          required: true,
          label: "NAME",
          align: "left",
          field: "name",
          sortable: true
        },
        {
          name: "assigned_to",
          required: true,
          label: "ASSIGNED TO",
          align: "left",
          field: "assigned_to",
          sortable: true
        },
        {
          name: "created_date",
          align: "left",
          label: "CREATED DATE",
          field: "created_date",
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
      addPermissionModal:false,
      set_score:false,
      permission_name:''
    }
  }
}
</script>

<style>
.q-table__top {
  border-bottom: 1px solid lightgrey;
}
</style>
