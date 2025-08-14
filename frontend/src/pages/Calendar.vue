<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-md">
      <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
        <q-card square class="no-shadow q-py-md full-height" style="border-right: 1px solid rgba(0, 0, 0, 0.12);">
          <q-card-section class="q-px-md text-weight-bold"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            <q-btn class="full-width" color="primary" icon="add" no-caps label="Add Event"/>
          </q-card-section>
          <q-separator style="margin-top: 9px"/>
          <q-card-section class="overflow-hidden q-pa-none flex q-ma-md flex-center text-weight-bold"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            <q-date
              flat
              v-model="date"
              minimal
            />
          </q-card-section>
          <q-separator/>
          <q-card-section class="q-pa-none"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            <q-list dense padding>
              <q-item-label header class="q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">FILTER
              </q-item-label>
              <q-item>
                <q-item-section side>
                  <q-checkbox dense :model-value="cal_filter.length===5"
                              @update:model-value="cal_filter_all?selected_all():false" label="View All" val="View All"
                              color="primary"/>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section side>
                  <q-checkbox dense v-model="cal_filter" @update:model-value="count++" label="Personal" val="Personal"
                              color="negative"/>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section side>
                  <q-checkbox dense v-model="cal_filter" @update:model-value="count++" label="Business" val="Business"
                              color="primary"/>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section side>
                  <q-checkbox dense v-model="cal_filter" @update:model-value="count++" label="Family" val="Family"
                              color="orange"/>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section side>
                  <q-checkbox dense v-model="cal_filter" @update:model-value="count++" label="Holiday" val="Holiday"
                              color="info"/>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section side>
                  <q-checkbox dense v-model="cal_filter" @update:model-value="count++" label="ETC" val="ETC"
                              color="green"/>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-9 col-md-9 col-sm-12 col-xs-12">
        <q-card class="no-shadow">
          <FullCalendar :options="calendarOptions"/>
        </q-card>
      </div>
    </div>
  </q-page>
</template>


<script>
import {defineComponent, ref} from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import listPlugin from '@fullcalendar/list'

let date = new Date();
let d = date.getDate();
let m = date.getMonth();
let y = date.getFullYear();
const cal_data = [
  {
    "title": "Important Event",
    "start": new Date(y, m, 1),
    "textColor": "#29c76f",
    "borderColor": "#da5f39",
    "calendar": "All"
  },
  {
    "title": "Vacation",
    "textColor": "#29c76f",
    "backgroundColor": "#e0f7e9",
    "start": new Date(y, m, d - 5),
    "end": new Date(y, m, d - 2),
    "calendar": "Personal"
  },
  {
    "title": "Weekly Meeting",
    "textColor": "#aeb0cc",
    "backgroundColor": "#eae8fd",
    "start": new Date(y, m, d + 3),
    "end": new Date(y, m, d + 5),
    "calendar": "Business"
  },
  {
    "title": "Client Meeting",
    "textColor": "#29c76f",
    "backgroundColor": "#e0f7e9",
    "start": new Date(y, m, d, 10, 30),
    "allDay": false,
    "calendar": "ETC"
  },
  {
    "id": 777,
    "title": "Lunch Break",
    "start": new Date(y, m, d, 12, 0),
    "end": new Date(y, m, d, 14, 0),
    "allDay": false,
    "calendar": "Personal"
  },
  {
    "title": "Family Gathering",
    "textColor": "#29c76f",
    "backgroundColor": "#e0f7e9",
    "start": new Date(y, m, d + 7),
    "end": new Date(y, m, d + 9),
    "calendar": "Personal"
  },
  {
    "title": "Click for Google",
    "start": new Date(y, m, 28),
    "end": new Date(y, m, 29),
    "textColor": "#aeb0cc",
    "url": "https://google.com/",
    "calendar": "Business"
  }
]

export default defineComponent({
  components: {
    FullCalendar,
  },
  data() {
    return {
      date: ref('2019/02/01'),
      view_all: ref(true),
      personal: ref(true),
      business: ref(true),
      cal_filter: ref(['Personal', 'ETC', 'Business', 'Holiday', 'Family']),
      cal_filter_all: ref(true),
      family: ref(true),
      holiday: ref(true),
      etc: ref(true),
      eventGuid: ref(0),
      currentEvents: ref([]),
      cal_data,
      count: ref(0)
    }
  },
  methods: {
    selected_all() {
      this.cal_filter = ['Personal', 'ETC', 'Business', 'Holiday', 'Family']
      this.count++
    },
    createEventId() {
      return String(this.eventGuid++)
    },
    handleDateSelect(selectInfo) {
      let self = this;
      let title = prompt('Please enter a new title for your event')
      let calendarApi = selectInfo.view.calendar

      calendarApi.unselect() // clear date selection

      if (title) {
        calendarApi.addEvent({
          id: self.createEventId(),
          title,
          start: selectInfo.startStr,
          end: selectInfo.endStr,
          allDay: selectInfo.allDay
        })
      }
    },
    handleEventClick(clickInfo) {
      if (confirm(`Are you sure you want to delete the event '${clickInfo.event.title}'`)) {
        clickInfo.event.remove()
      }
    },
    handleEvents(events) {
      this.currentEvents = events
    },
  },
  computed: {
    calendarOptions() {

      let final_cal_data = []

      if (this.cal_filter.length === 5) {
        final_cal_data = this.cal_data
      } else {
        let self = this;
        final_cal_data = this.cal_data.filter(function (item) {
          return self.cal_filter.includes(item.calendar)
        })
        console.log(final_cal_data)
      }
      return {
        plugins: [
          dayGridPlugin,
          timeGridPlugin,
          interactionPlugin,
          listPlugin
        ],
        headerToolbar: {
          left: 'prev,next',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
        },
        initialView: 'dayGridMonth',
        events: final_cal_data, // alternatively, use the `events` setting to fetch from a feed
        editable: true,
        selectable: true,
        selectMirror: true,
        dayMaxEvents: true,
        weekends: true,
        select: this.handleDateSelect,
        eventClick: this.handleEventClick,
        eventsSet: this.handleEvents,
        /* you can update a remote database when these fire:
        eventAdd:
        eventChange:
        eventRemove:
        */
      }
    }
  }
})
</script>

<style>
:root {
  --fc-button-text-color: #7367f0;
  --fc-button-bg-color: #e8e7fd;
  --fc-button-border-color: #cbc9fa;
  --fc-button-hover-bg-color: #dddbfc;
  --fc-button-hover-border-color: #dddbfc;
  --fc-button-active-bg-color: #dddbfc;
  --fc-button-active-border-color: #cbc9fa;

  --fc-event-bg-color: #e8e7fd;
  --fc-event-border-color: #ffffff;
  --fc-event-text-color: #7367f0;
  --fc-event-selected-overlay-color: rgba(0, 0, 0, 0.25);
}

.fc-theme-standard .fc-scrollgrid {
  border-top: 1px solid var(--fc-border-color) !important;
  border-bottom: 1px solid var(--fc-border-color) !important;
  border-left: 0;
  border-right: 0;
}

.fc-header-toolbar {
  padding: 12px 22px 0 22px;
}

.fc-event {
  padding: 2px;
}

.fc-button-group .fc-button {
  text-transform: capitalize;
}
</style>
