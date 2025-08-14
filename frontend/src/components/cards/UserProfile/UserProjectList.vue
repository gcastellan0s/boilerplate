<template>
  <div style="height: 100%">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card flat class="shadow_custom" bordered>
          <q-card-section class="row q-pa-none">
            <q-table title-class="text-grey-7 text-h6" flat class="full-width"
                     :rows="data"
                     :columns="columns"
                     :filter="filter"
                     :table-class="$q.dark.isActive ? 'dark_text' : 'text-grey-8 list_title'"
                     :pagination="{rowsPerPage: 10}">
              <template v-slot:header="props">
                <q-tr :props="props" style="height: 60px;">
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
              <template v-slot:top-right="props">
                <q-input placeholder="Search" style="width: 250px" class="q-mt-sm" outlined dense debounce="300" v-model="filter"/>
              </template>
              <template v-slot:top-left="props">
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                       class="col-md-12 q-mt-sm col-lg-12 col-xs-12 col-sm-12 q-mb-sm text-weight-medium title">
                    Project List
                  </div>
              </template>
              <template v-slot:body-cell-project="props">
                <q-td :props="props" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  <q-list class="card-list">
                    <q-item class="q-pl-none">
                      <q-item-section side>
                        <q-avatar
                          size="24"
                        >
                          <img :src="props.row.logo" alt="Avatar"/>
                        </q-avatar>
                      </q-item-section>

                      <q-item-section>
                        <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
                          {{ props.row.name }}
                          <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">{{ props.row.project }}</div>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </q-td>
              </template>
              <template v-slot:body-cell-progress="props">
                <q-td :props="props">
                  <div>
                    <q-linear-progress style="width: 100px" rounded size="7px"
                                       :value="props.row.progress/100" :class="props.row.progressColor" class="inline-block q-mr-sm"
                    />
                    <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                          style="font-size: 16px;">{{ props.row.progress }}%</span>
                  </div>
                </q-td>
              </template>
              <template v-slot:body-cell-action="props">
                <q-td :props="props">
                    <span>
                    <Icon style="font-size: 20px" icon="tabler:dots-vertical" class="cursor-pointer" alt="Avatar"/>
                    <q-menu>
                      <q-list bordered>
                        <q-item clickable>
                          <q-item-section>Download</q-item-section>
                        </q-item>
                        <q-item clickable>
                          <q-item-section>Delete</q-item-section>
                        </q-item>
                        <q-item clickable>
                          <q-item-section>View</q-item-section>
                        </q-item>
                      </q-list>
                    </q-menu>
                  </span>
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
import figma from '../../../assets/icons/project-icons/figma.png'
import python from '../../../assets/icons/project-icons/python.png'
import react from '../../../assets/icons/project-icons/react.png'
import vue from '../../../assets/icons/project-icons/vue.png'
import xamarin from '../../../assets/icons/project-icons/xamarin.png'

export default {
  name: "UserProjectList",
  data() {
    return {
      select_status: 'Select Status',
      select_show_per_page: '5',
      role: '',
      plan: '',
      status: '',
      filter: '',
      data: ref([
        {
          logo: react,
          name: 'BGC eCommerce App',
          project: 'React Project',
          leader: 'Eileen',
          progress: 78,
          progressColor: 'text-green',
          hours: '18:42'
        },
        {
          logo: figma,
          name: 'Falcon Logo Design',
          project: 'Figma Project',
          leader: 'Owen',
          progress: 18,
          progressColor: 'text-red',
          hours: '20:42',
        },
        {
          logo: vue,
          name: 'Dashboard Design',
          project: 'Vuejs Project',
          leader: 'Keith',
          progress: 62,
          progressColor: 'text-primary',
          hours: '120:87',
        },
        {
          logo: xamarin,
          name: 'Foodista mobile app',
          project: 'Xamarin Project',
          leader: 'Merline',
          progress: 8,
          progressColor: 'text-red',
          hours: '120:87',
        },
        {
          logo: python,
          name: 'Dojo Email App',
          project: 'Python Project',
          leader: 'Harmonia',
          progress: 49,
          progressColor: 'text-primary',
          hours: '230:10',
        }
      ]),
      columns: [
        {
          name: "project",
          align: "left",
          label: "PROJECT",
          field: "name",
          sortable: true
        },
        {
          name: "total_task",
          required: true,
          label: "TOTAL TASK",
          align: "left",
          field: "leader",
          sortable: true
        },
        {
          name: "progress",
          required: true,
          label: "PROGRESS",
          align: "left",
          field: "progress",
          sortable: true
        },
        {
          name: "action",
          align: "center",
          label: "ACTION",
          field: "",
          sortable: true
        },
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

.q-table {
  border-top: 1px solid lightgrey;
}
</style>
