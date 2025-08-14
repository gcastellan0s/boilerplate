<template>
  <div class="row q-col-gutter-lg">
    <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
      <q-card flat class="no-shadow bg-transparent no-border card_style fit">
        <q-card-section class="row q-pa-none">
          <q-table title-class="text-h6" :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-7'"
                   title="Sales Invoices" flat class="full-width"
                   :rows="data"
                   :columns="columns"
                   :table-class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-7'"
                   :filter="filter"
                   :pagination="{rowsPerPage: 10}">
            <template v-slot:header="props">
              <q-tr :props="props" style="height: 60px">
                <q-th
                  v-for="col in props.cols"
                  :key="col.name"
                  :props="props"
                  :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-7'"
                  class="text-weight-bold"
                  style="font-size: 13px"
                >
                  <span v-if="col.label != 'action'">{{ col.label }}</span>
                  <span v-if="col.label === 'action'">
                    <q-checkbox dense v-model="all_checked"/>
                  </span>
                </q-th>
              </q-tr>
            </template>
            <template v-slot:top-left="props">
              <span class="text-weight-medium title" :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Course you are taking</span>
            </template>
            <template v-slot:top-right="props">

              <q-input outlined dense debounce="300" v-model="filter" placeholder="Course Name">
                <template v-slot:append>
                  <q-icon name="search"/>
                </template>
              </q-input>
            </template>
            <template v-slot:body-cell-course_name="props">
              <q-td :props="props" :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                <q-list class="card-list">
                  <q-item class="q-pl-none">
                    <q-item-section side>
                      <q-avatar
                        size="34" rounded
                        :style="{'background-color':props.row.color}" :text-color="props.row.text_color"
                      >
                        <Icon :icon="props.row.avatarIcon"/>
                      </q-avatar>
                    </q-item-section>

                    <q-item-section class="q-pl-sm">
                      <q-item-label :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                        {{ props.row.name }}
                      </q-item-label>
                      <q-item-label :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                        {{ props.row.person_name }}
                      </q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-td>
            </template>
            <template v-slot:body-cell-action="props">
              <q-td :props="props" :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                <q-checkbox dense v-model="props.row.is_checked"/>
              </q-td>
            </template>
            <template v-slot:body-cell-progress="props">
              <q-td :props="props">
                <span :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                      style="font-size: 16px;">{{ props.row.progress }}%</span>
                <q-linear-progress style="width: 120px" rounded size="7px"
                                   :value="props.row.progress/100" class="inline-block text-primary q-mx-sm"
                />
                <span class="text-grey-6" style="font-size: 14px;">{{ props.row.total }}/{{ props.row.out_of }}</span>
              </q-td>
            </template>
            <template v-slot:body-cell-status="props">
              <q-td :props="props">
                <div class="row">
                  <div class="col-lg-4 col-md-4 col-sm-6 col-xs-6">
                    <q-item>
                      <q-item-section side class="q-pr-sm">
                        <Icon style="font-size: 20px" class="text-primary" :icon="props.row.avatarIcon"/>
                      </q-item-section>

                      <q-item-section>
                        <q-item-label :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                          {{ props.row.status.users }}
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </div>
                  <div class="col-lg-4 col-md-4 col-sm-6 col-xs-6">
                    <q-item>
                      <q-item-section side class="q-pr-sm">
                        <Icon style="font-size: 20px" class="text-info" :icon="props.row.avatarIcon"/>
                      </q-item-section>

                      <q-item-section>
                        <q-item-label :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                          {{ props.row.status.book }}
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </div>
                  <div class="col-lg-4 col-md-4 col-sm-6 col-xs-6">
                    <q-item>
                      <q-item-section side class="q-pr-sm">
                        <Icon style="font-size: 20px;" class="text-negative" :icon="props.row.avatarIcon"/>
                      </q-item-section>

                      <q-item-section>
                        <q-item-label :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                          {{ props.row.status.video }}
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </div>
                </div>
              </q-td>
            </template>

          </q-table>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script>
import {ref} from 'vue';

export default {
  name: "AcademyCourseTable",
  data() {
    return {
      select_show_per_page: '10',
      filter: '',
      all_checked: ref(false),
      columns: [
        {
          name: "action",
          align: "left",
          label: "action",
          field: "",
          style: "width: 5%",
          sortable: false
        },
        {
          name: "course_name",
          required: true,
          label: "COURSE NAME",
          align: "left",
          field: "course_name",
          style: "width: 32%",
          sortable: true
        },
        {
          name: "time",
          required: true,
          label: "TIME",
          align: "left",
          field: "time",
          style: "width: 10%",
          sortable: true
        },
        {
          name: "progress",
          align: "left",
          label: "PROGRESS",
          field: "progress",
          style: "width: 25%",
          sortable: true
        },
        {
          name: "status",
          align: "left",
          label: "STATUS",
          field: "status",
          sortable: true
        }
      ]
    }
  },
  computed: {
    data() {
      return [
        {
          name: "UI/UX Design",
          is_checked: false,
          time: "19h 17m",
          invoice_id: "#4321",
          amount: "$3077",
          status: {users: 295, book: 34, video: 26},
          invoice_date: "09 May 2020",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:mail',
          statsColor: 'negative',
          person_name: 'Maybelle Zmitrovich',
          client_description: 'Software Development',
          progress: 89,
          total: 67,
          out_of: 100,
          client_initials: 'JK',
          "color": this.$q.dark.isActive ? "#324b50" : "#e1f6e8",
          "text_color": "positive"
        },
        {
          name: "Typography Theory",
          is_checked: false,
          time: "16h 15m",
          invoice_id: "#4322",
          amount: "$2230",
          status: {users: 285, book: 30, video: 54},
          invoice_date: "19 Nov 2020",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:link',
          statsColor: 'negative',
          person_name: 'Rollie Parsons',
          client_description: 'Software Development',
          progress: 22,
          total: 49,
          out_of: 50,
          client_initials: 'ST',
          "text_color": "negative",
          "color": this.$q.dark.isActive ? "#4e394b" : "#fde4e3"
        },
        {
          name: "The Ultimate Drawing Course",
          is_checked: false,
          time: "16h 24m",
          invoice_id: "#4324",
          amount: "$5285",
          status: {users: 274, book: 21, video: 60},
          invoice_date: "02 Aug 2020",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:click',
          statsColor: 'negative',
          person_name: 'Bernarr Markie',
          client_description: 'Unlimited Extended License',
          progress: 10,
          total: 11,
          out_of: 10,
          client_initials: 'AF',
          "text_color": "info",
          "color": this.$q.dark.isActive ? "#314d63" : "#e1f8fc"
        },
        {
          name: "The Science of Everyday Thinking",
          is_checked: false,
          time: "8h 44m",
          invoice_id: "#4324",
          amount: "$5285",
          status: {users: 250, book: 12, video: 95},
          invoice_date: "02 Aug 2020",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:users',
          statsColor: 'negative',
          person_name: 'Freda Garham',
          client_description: 'Unlimited Extended License',
          progress: 81,
          total: 22,
          out_of: 100,
          client_initials: 'AF',
          "text_color": "negative",
          "color": this.$q.dark.isActive ? "#4e394b" : "#fde4e3"
        },
        {
          name: "The Science of Critical Thinking",
          is_checked: false,
          time: "4h 59m",
          invoice_id: "#4324",
          amount: "$5285",
          status: {users: 246, book: 22, video: 77},
          invoice_date: "02 Aug 2020",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:alert-triangle',
          statsColor: 'negative',
          person_name: 'Papageno Sloy',
          client_description: 'Unlimited Extended License',
          progress: 55,
          total: 22,
          out_of: 20,
          client_initials: 'AF',

          "color": this.$q.dark.isActive ? "#51454a" : "#ffefe2",
          "text_color": "warning"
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
