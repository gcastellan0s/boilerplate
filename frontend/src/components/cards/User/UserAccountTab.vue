<template>
  <div style="height: 100%">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card flat class="shadow_custom">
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
              <template v-slot:top="props">
                <div class="row full-width q-pt-md q-pl-md">
                  <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="col-md-12 col-lg-12 col-xs-12 col-sm-12 q-mb-lg text-weight-medium title">
                    User's Projects List
                  </div>
                  <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="col-md-12 col-lg-12 col-xs-12 col-sm-12 q-mb-sm text-weight-medium title">
                    <q-select style="width: 80px;float: left" color="primary" label-color="primary" outlined dense
                              v-model="select_show_per_page"
                              :options="['5', '10', '50', '100', 'All']"/>
                    <q-input style="width: 35%;float: right" outlined dense debounce="300" v-model="filter" />
                  </div>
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
                        <q-item-label class="list_title" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                          {{ props.row.name }}
                          <div class="text-grey-6 text-caption">{{ props.row.project }}</div>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </q-td>
              </template>
              <template v-slot:body-cell-progress="props">
                <q-td :props="props">
                  <div class="row"><span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                                         style="font-size: 16px;">{{ props.row.progress }}%</span></div>
                  <div>
                    <q-linear-progress style="width: 130px" rounded size="7px"
                                       :value="props.row.progress/100" class="inline-block text-primary q-mr-sm"
                    />
                  </div>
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
import html5 from '../../../assets/icons/project-icons/html5.png'
import python from '../../../assets/icons/project-icons/python.png'
import react from '../../../assets/icons/project-icons/react.png'
import sketch from '../../../assets/icons/project-icons/sketch.png'
import vue from '../../../assets/icons/project-icons/vue.png'
import xamarin from '../../../assets/icons/project-icons/xamarin.png'

export default {
  name: "UserAccountTab",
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
          totalTask: '122/240',
          progress: 78,
          hours: '18:42',
        },
        {
          logo: figma,
          name: 'Falcon Logo Design',
          project: 'Figma Project',
          totalTask: '09/56',
          progress: 18,
          hours: '20:42',
        },
        {
          logo: vue,
          name: 'Dashboard Design',
          project: 'Vuejs Project',
          totalTask: '290/320',
          progress: 62,
          hours: '120:87',
        },
        {
          logo: xamarin,
          name: 'Foodista mobile app',
          project: 'Xamarin Project',
          totalTask: '290/320',
          progress: 8,
          hours: '120:87',
        },
        {
          logo: python,
          name: 'Dojo Email App',
          project: 'Python Project',
          totalTask: '120/186',
          progress: 49,
          hours: '230:10',
        },
        {
          logo: sketch,
          name: 'Blockchain Website',
          project: 'Sketch Project',
          totalTask: '99/109',
          progress: 92,
          hours: '342:41',
        },
        {
          logo: html5,
          name: 'Hoffman Website',
          project: 'HTML Project',
          totalTask: '98/110',
          progress: 88,
          hours: '12:45',
        },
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
          field: "totalTask",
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
          name: "hours",
          align: "left",
          label: "HOURS",
          field: "hours",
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
