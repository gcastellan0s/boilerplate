<template>
  <div class="row q-col-gutter-lg">
    <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12" v-for="item in card_data">
      <q-card class="no-shadow card_style fit" bordered>
        <q-card-section class="q-px-lg q-pt-md q-pb-none">
          <div class="row">
            <div class="col-6">
              <span class="subtitle"
                    :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ item.sub_title }}</span>
            </div>
            <div class="col-6 relative-position">
              <q-avatar
                v-for="n in 5"
                :key="n"
                size="30px"
                class="overlapping"
                :style="`left: ${n * 25}px`"
              >
                <img :src="`https://cdn.quasar.dev/img/avatar${n + 1}.jpg`" alt="Avatar"/>
              </q-avatar>
            </div>
          </div>

          <div class="text-h6 q-mt-xs" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ item.title }}
          </div>
        </q-card-section>
        <q-card-section class="q-px-lg q-pt-none" style="display: flow-root">
          <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            <div class="text-subtitle1 q-pt-xs text-primary float-left">Edit Role</div>
            <div class="text-subtitle1 q-pt-xs text-primary float-right">
              <q-icon color="grey" size="20px" name="content_copy"/>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style" bordered>
        <q-card-section class="q-pa-none">
          <div class="q-pa-lg text-right">
            <q-btn color="primary" class="q-mb-xs" no-caps padding="xs lg" @click="addNewRoleModal=true">Add New Role</q-btn>
            <p class="text-subtitle1 text-grey-8 " :class="$q.dark.isActive ? 'dark_text' : ''">Add role, if it doesn't exist.</p>
          </div>
          <div class="img_style">
            <img style="width: 47%;" :src="congoImg" alt="John's Avatar"/>
          </div>
        </q-card-section>
      </q-card>
    </div>
  </div>

  <q-dialog v-model="addNewRoleModal" persistent transition-show="scale" transition-hide="scale">
    <q-card class="q-px-lg" style="min-width: 800px">
      <q-card-section class="q-pt-md q-mt-sm">
          <div class="text-h5 text-center q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-9'">
            Add New Role
          </div>
          <div class="text-subtitle1 text-center q-mt-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Set Role Permissions
          </div>
          <div class="text-subtitle1 text-grey-8 q-mt-md">
            <q-item-label class="text-body2" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Role Name</q-item-label>
            <q-input dense class="q-py-sm" v-model="role_name" outlined label="Enter Role Name"/>
          </div>
          <div class="text-h5 q-mt-md q-pt-xs" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-9'">
            Role Permissions
          </div>
          <div class="q-mt-md">
            <q-table title-class="text-grey-7 text-h6" title="Sales Invoices" flat class="full-width card_style"
                     :rows="rows"
                     hide-header
                     hide-bottom
                     :columns="columns"
                     :filter="filter"
                     :pagination="{rowsPerPage: 10}">
              <template v-slot:top-left="props">
                <span class="text-subtitle1 q-pr-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">Administrator Access</span>
              </template>
              <template  v-slot:top-right="props">
                  <q-checkbox :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" dense v-model="chk_select_all">Select All</q-checkbox>
              </template>
              <template v-slot:body-cell-permission="props">
                <q-td :props="props" class="text-primary cursor-pointer">
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class=" text-subtitle1 q-pr-sm">{{ props.row.permission }}</span>
                </q-td>
              </template>
              <template v-slot:body-cell-read="props">
                <q-td :props="props" class="cursor-pointer" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  <q-checkbox dense v-model="props.row.read">Read</q-checkbox>
                </q-td>
              </template>
              <template v-slot:body-cell-write="props">
                <q-td :props="props" class="cursor-pointer" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  <q-checkbox dense v-model="props.row.write">Write</q-checkbox>
                </q-td>
              </template>
              <template v-slot:body-cell-create="props">
                <q-td :props="props" class="cursor-pointer" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  <q-checkbox dense v-model="props.row.create">Create</q-checkbox>
                </q-td>
              </template>
            </q-table>
          </div>
      </q-card-section>

      <q-card-actions class="q-pl-lg text-center q-pb-sm flex flex-center q-pb-xl">
        <q-btn @click="addNewRoleModal=false" padding="8px 15px" color="primary" no-caps label="Submit" class="q-mr-sm">
        </q-btn>
        <q-btn @click="addNewRoleModal=false" padding="8px 15px" flat class="text-grey-7 bg-grey-3" no-caps label="Cancel">
        </q-btn>
      </q-card-actions>
    </q-card>
  </q-dialog>

</template>

<script>
import { ref } from 'vue';
import congoImg from '../../../assets/illustrations/girl-using-mobile.png';
export default {
  name: "RolesCards",
  data() {
    return {
      congoImg,
      card_data:[
        {
          title:'Administrator',
          sub_title:'Total 4 users'
        },
        {
          title:'Manager',
          sub_title:'Total 7 users'
        },
        {
          title:'Users',
          sub_title:'Total 5 users'
        },
        {
          title:'Support',
          sub_title:'Total 6 users'
        },
        {
          title:'Restricted User',
          sub_title:'Total 10 users'
        }
      ],
      data: {
        icon: 'tabler:currency-dollar',
      },
      addNewRoleModal:false,
      filter: '',
      columns: [
        {
          name: "permission",
          align: "left",
          field: "permission",
          sortable: true
        },
        {
          name: "read",
          align: "right",
          field: "read",
          sortable: true
        },
        {
          name: "write",
          align: "right",
          field: "write",
          sortable: true
        },
        {
          name: "create",
          align: "right",
          field: "create",
          sortable: true
        }
      ],
      rows: [
        {
          permission: "User Management",
          read:false,
          write:false,
          create:false
        },
        {
          permission: "Content Management",
          read:false,
          write:false,
          create:false
        },
        {
          permission: "Disputes Management",
          read:false,
          write:false,
          create:false
        },
        {
          permission: "Database Management",
          read:false,
          write:false,
          create:false
        },
        {
          permission: "Financial Management",
          read:false,
          write:false,
          create:false
        },
        {
          permission: "Reporting",
          read:false,
          write:false,
          create:false
        },
        {
          permission: "API Control",
          read:false,
          write:false,
          create:false
        },
        {
          permission: "Repository Management",
          read:false,
          write:false,
          create:false
        },
        {
          permission: "Payroll",
          read:false,
          write:false,
          create:false
        },
      ],
      chk_select_all:ref(false),
      role_name:ref('')
    }
  }
}
</script>

<style scoped>
.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}

.img_style {
  position: absolute;
  left: 20px;
  bottom: -7px;
}

.overlapping {
  border: 2px solid white;
  position: absolute;
}
</style>
