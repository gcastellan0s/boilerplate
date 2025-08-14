<template>
  <div class="row q-col-gutter-lg">
    <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
      <q-card flat class="no-shadow no-border card_style fit">
        <q-card-section class="row q-pa-none">
          <q-table title-class="text-grey-7 text-h6" title="Sales Invoices" flat class="full-width"
                   :rows="data"
                   grid
                   :columns="columns"
                   table-class="text-grey-7"
                   :filter="filter"
                   :pagination="{rowsPerPage: 10}">
            <template v-slot:top-left="props">
              <div class="text-weight-medium title row" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                <div class="col-12">My Courses</div>
                <div class="col-12 text-subtitle1">Total 6 course you have purchased</div>
              </div>
            </template>
            <template v-slot:top-right="props">

              <q-input outlined dense debounce="300" v-model="filter" placeholder="Course Name">
                <template v-slot:append>
                  <q-icon name="search"/>
                </template>
              </q-input>
            </template>
            <template v-slot:item="props">
              <div class="q-pa-xs col-xs-12 col-sm-6 col-md-4">
                <q-card class="no-shadow card_style q-pa-sm q-ma-sm" bordered>
                  <q-img
                    :src="pages1"
                    cover
                  />
                  <q-card-section class="text-subtitle1 color q-pb-none">
                    <div class="row no-wrap items-center">
                      <div class="col">
                        <q-chip dense square :color="props.row.category.bgColor"
                                :text-color="props.row.category.textColor">
                          {{ props.row.category.name }}
                        </q-chip>
                      </div>
                      <div class="col text-right vertical-middle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                        {{ props.row.star }}
                        <q-icon name="star" style="margin-top: -4px;" class="inline-block q-mr-sm" size="20px"
                                color="orange"/>
                        <span class="text-grey-6">({{ props.row.views }})</span>
                      </div>
                    </div>
                  </q-card-section>
                  <q-card-section class="text-subtitle1 color q-pb-none">
                    <div class="row no-wrap items-center">
                      <div class="col text-subtitle1 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                        {{ props.row.name }}<br>
                        <p class="text-subtitle2 text-weight-regular" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Introductory course for Angular and
                          framework basics in web development.</p>
                      </div>
                    </div>
                  </q-card-section>
                  <q-card-section class="text-subtitle1 color q-py-none">
                    <span v-if="props.row.time !== 'Completed'" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                      <q-icon size="18px" name="timer" class="q-mr-sm"/>
                      {{ props.row.time }}
                    </span>
                    <span v-if="props.row.time === 'Completed'" class="" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                      <q-icon size="18px" name="check" class="q-mr-sm"/>
                      {{ props.row.time }}
                    </span>
                  </q-card-section>
                  <q-card-section class="text-subtitle1 color q-py-none">
                    <q-linear-progress style="width: 120px" rounded size="7px"
                                       :value="props.row.progress/100"
                                       class="inline-block text-primary full-width q-mx-sm"
                    />
                  </q-card-section>
                  <q-card-section class="text-subtitle1 color q-pt-sm">
                    <div class="row no-wrap items-center">
                      <div class="col q-px-xs">
                        <q-btn flat icon="refresh" :style="{'background-color':$q.dark.isActive ? '#324b50' : '#e1f6e8'}" text-color="positive" label="Start Over" no-caps class="full-width"/>
                      </div>
                      <div class="col q-px-xs">
                        <q-btn flat label="Continue" icon-right="chevron_right" no-caps
                               class="full-width" :style="{'background-color':$q.dark.isActive ? '#3a3c64' : '#e8e7fd'}" text-color="primary"/>
                      </div>
                    </div>
                  </q-card-section>
                </q-card>
              </div>
            </template>

          </q-table>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script>
import {ref} from 'vue';
import pages1 from '../../../assets/pages/1.png'

export default {
  name: "AcademyMyCoursesList",
  components: {pages1},
  data() {
    return {
      pages1,
      select_show_per_page: '10',
      filter: '',
      all_checked: ref(false),
      data: [
        {
          name: "Basics of Angular",
          star: '4.4',
          views: '1.23k',
          category: {name: 'Web', textColor: 'primary', bgColor: 'deep-purple-1'},
          is_checked: false,
          time: "30 minutes",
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
          client_initials: 'JK'
        },
        {
          name: "Figma & More",
          star: '4.2',
          views: '424',
          category: {name: 'UI/UX', textColor: 'red', bgColor: 'red-1'},
          is_checked: false,
          time: "16 hours",
          invoice_id: "#4322",
          amount: "$2230",
          status: {users: 285, book: 30, video: 54},
          invoice_date: "19 Nov 2020",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:mail',
          statsColor: 'negative',
          person_name: 'Rollie Parsons',
          client_description: 'Software Development',
          progress: 22,
          total: 49,
          out_of: 50,
          client_initials: 'ST'
        },
        {
          name: "Keyword Research",
          star: '5',
          views: '12',
          category: {name: 'SEO', textColor: 'green', bgColor: 'green-1'},
          is_checked: false,
          time: "7 hours",
          invoice_id: "#4324",
          amount: "$5285",
          status: {users: 274, book: 21, video: 60},
          invoice_date: "02 Aug 2020",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:mail',
          statsColor: 'negative',
          person_name: 'Bernarr Markie',
          client_description: 'Unlimited Extended License',
          progress: 10,
          total: 11,
          out_of: 10,
          client_initials: 'AF'
        },
        {
          name: "Basics to Advanced",
          star: '3.8',
          views: '634',
          category: {name: 'Music', textColor: 'cyan', bgColor: 'cyan-1'},
          is_checked: false,
          time: "30 minutes",
          invoice_id: "#4324",
          amount: "$5285",
          status: {users: 250, book: 12, video: 95},
          invoice_date: "02 Aug 2020",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:mail',
          statsColor: 'negative',
          person_name: 'Freda Garham',
          client_description: 'Unlimited Extended License',
          progress: 81,
          total: 22,
          out_of: 100,
          client_initials: 'AF'
        },
        {
          name: "Art & Drawing",
          star: '4.7',
          views: '34',
          category: {name: 'Painting', textColor: 'orange', bgColor: 'orange-1'},
          is_checked: false,
          time: "Completed",
          invoice_id: "#4324",
          amount: "$5285",
          status: {users: 246, book: 22, video: 77},
          invoice_date: "02 Aug 2020",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:mail',
          statsColor: 'negative',
          person_name: 'Papageno Sloy',
          client_description: 'Unlimited Extended License',
          progress: 100,
          total: 22,
          out_of: 20,
          client_initials: 'AF'
        },
        {
          name: "Basics Fundamentals",
          star: '3.6',
          views: '2.5k',
          category: {name: 'UI/UX', textColor: 'red', bgColor: 'red-1'},
          is_checked: false,
          time: "16 hours",
          invoice_id: "#4324",
          amount: "$5285",
          status: {users: 250, book: 12, video: 95},
          invoice_date: "02 Aug 2020",
          avatarColor: 'green-1',
          avatarIcon: 'tabler:mail',
          statsColor: 'negative',
          person_name: 'Freda Garham',
          client_description: 'Unlimited Extended License',
          progress: 81,
          total: 22,
          out_of: 100,
          client_initials: 'AF'
        }
      ],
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

.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
