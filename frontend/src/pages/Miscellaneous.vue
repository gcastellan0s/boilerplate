<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Numeral JS
              </q-card-section>

              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <q-markup-table class="no-shadow remove_n card_style" separator="horizontal">
                  <tbody style="border-top: 0 !important">
                  <tr>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">Input</td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">Output</td>
                  </tr>
                  <tr>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      numeral(value).format('0,0')
                    </td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ formatNumber(1020, '0,0') }}
                    </td>
                  </tr>
                  <tr>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      numeral(1257453).format('0.0a')
                    </td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ formatNumber(1257453, '0.0a') }}
                    </td>
                  </tr>
                  <tr>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      numeral(1000.234).format('$0,0.00')
                    </td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ formatNumber(1000.234, '$0,0.00') }}
                    </td>
                  </tr>
                  <tr>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      numeral(0.974878234).format('0.000%')
                    </td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ formatNumber(0.974878234, '0.000%') }}
                    </td>
                  </tr>
                  <tr>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      numeral(63846).format('00:00:00')
                    </td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ formatNumber(63846, '00:00:00') }}
                    </td>
                  </tr>
                  </tbody>
                </q-markup-table>
              </q-card-section>
            </q-card-section>
          </q-card-section>

        </q-card>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Clipboard
              </q-card-section>
              <!--              copy to clip board and cut using input -->
              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">

                <q-input outlined v-model="input" label="Input" class="q-mb-md"/>
                <q-btn @click="copyToClipboardData(input)" label="Copy to clipboard" class="q-mb-md card_style"
                       color="primary" no-caps/>
              </q-card-section>

            </q-card-section>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Generate UID
              </q-card-section>
              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">

                <q-input outlined v-model="input2" label="UID" class="q-mb-md" readonly dense/>
                <q-btn @click="generateUid" label="Generate UID" class="q-mb-md card_style"
                       color="primary" no-caps/>
              </q-card-section>

            </q-card-section>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Day JS
              </q-card-section>

              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <q-markup-table class="no-shadow remove_n card_style" separator="horizontal">
                  <tbody style="border-top: 0 !important">
                  <tr>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">Format</td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">Output</td>
                  </tr>
                  <tr v-for="(format, index) in formats" :key="index">
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ format.pattern }}
                    </td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ formatDate(format.pattern) }}
                    </td>
                  </tr>
                  </tbody>
                </q-markup-table>
              </q-card-section>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Moment.js Date Formats
              </q-card-section>

              <!-- Basic Formats -->
              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <div class="text-subtitle1 q-pb-sm text-weight-medium">Basic Formats</div>
                <q-markup-table class="no-shadow remove_n card_style" separator="horizontal">
                  <tbody>
                  <tr>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">Format</td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">Output</td>
                  </tr>
                  <tr v-for="(format, index) in basicFormats" :key="'basic-' + index">
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ format.pattern }}
                    </td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ formatDate(format.pattern) }}
                    </td>
                  </tr>
                  </tbody>
                </q-markup-table>
              </q-card-section>

              <!-- Relative Time -->
              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <div class="text-subtitle1 q-pb-sm text-weight-medium">Relative Time</div>
                <q-markup-table class="no-shadow remove_n card_style" separator="horizontal">
                  <tbody>
                  <tr>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">Description</td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">Output</td>
                  </tr>
                  <tr v-for="(time, index) in relativeTime" :key="'relative-' + index">
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ time.description }}
                    </td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ time.value }}
                    </td>
                  </tr>
                  </tbody>
                </q-markup-table>
              </q-card-section>

              <!-- Calendar Time -->
              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <div class="text-subtitle1 q-pb-sm text-weight-medium">Calendar Time</div>
                <q-markup-table class="no-shadow remove_n card_style" separator="horizontal">
                  <tbody>
                  <tr>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">Description</td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">Output</td>
                  </tr>
                  <tr v-for="(cal, index) in calendarTime" :key="'calendar-' + index">
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ cal.description }}
                    </td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ cal.value }}
                    </td>
                  </tr>
                  </tbody>
                </q-markup-table>
              </q-card-section>

              <!-- Locale Formats -->
              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <div class="text-subtitle1 q-pb-sm text-weight-medium">Locale Formats</div>
                <q-markup-table class="no-shadow remove_n card_style" separator="horizontal">
                  <tbody>
                  <tr>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">Format</td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">Output</td>
                  </tr>
                  <tr v-for="(locale, index) in localeFormats" :key="'locale-' + index">
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ locale.pattern }}
                    </td>
                    <td class="text-left" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                      {{ formatDateMoment(locale.pattern) }}
                    </td>
                  </tr>
                  </tbody>
                </q-markup-table>
              </q-card-section>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import numeral from 'numeral'
import {copyToClipboard, uid} from 'quasar'
import dayjs from 'dayjs'
import moment from 'moment'

export default defineComponent({
  name: 'Miscellaneous',
  data() {
    return {
      input: '',
      input2: '',
      sampleDate: dayjs('2024-01-02T15:30:45'),
      formats: [
        {pattern: 'Basic ISO Format', format: ''},
        {pattern: 'YYYY-MM-DD', format: 'YYYY-MM-DD'},
        {pattern: 'DD/MM/YYYY hh:mm A', format: 'DD/MM/YYYY hh:mm A'},
        {pattern: 'dddd, MMMM D, YYYY', format: 'dddd, MMMM D, YYYY'},
        {pattern: 'Localized (LLL)', format: 'LLL'},
        {pattern: 'Time Only (HH:mm:ss)', format: 'HH:mm:ss'},
        {pattern: 'With Timezone (Z)', format: 'YYYY-MM-DD HH:mm:ss Z'},
        {pattern: '[Day] D [of] MMMM', format: '[Day] D [of] MMMM'}
      ],
      basicFormats: [
        {pattern: 'MMMM Do YYYY, h:mm:ss a'},
        {pattern: 'dddd'},
        {pattern: 'MMM Do YY'},
        {pattern: 'YYYY [escaped] YYYY'},
        {pattern: ''} // default format
      ],
      relativeTime: [
        {
          description: 'October 31, 2011',
          value: moment("20111031", "YYYYMMDD").fromNow()
        },
        {
          description: 'June 20, 2012',
          value: moment("20120620", "YYYYMMDD").fromNow()
        },
        {
          description: 'Start of day',
          value: moment().startOf('day').fromNow()
        },
        {
          description: 'End of day',
          value: moment().endOf('day').fromNow()
        },
        {
          description: 'Start of hour',
          value: moment().startOf('hour').fromNow()
        }
      ],
      calendarTime: [
        {
          description: '10 days ago',
          value: moment().subtract(10, 'days').calendar()
        },
        {
          description: '6 days ago',
          value: moment().subtract(6, 'days').calendar()
        },
        {
          description: '3 days ago',
          value: moment().subtract(3, 'days').calendar()
        },
        {
          description: 'Yesterday',
          value: moment().subtract(1, 'days').calendar()
        },
        {
          description: 'Today',
          value: moment().calendar()
        },
        {
          description: 'Tomorrow',
          value: moment().add(1, 'days').calendar()
        },
        {
          description: '3 days later',
          value: moment().add(3, 'days').calendar()
        },
        {
          description: '10 days later',
          value: moment().add(10, 'days').calendar()
        }
      ],
      localeFormats: [
        {pattern: 'LT'},
        {pattern: 'LTS'},
        {pattern: 'L'},
        {pattern: 'l'},
        {pattern: 'LL'},
        {pattern: 'll'},
        {pattern: 'LLL'},
        {pattern: 'lll'},
        {pattern: 'LLLL'},
        {pattern: 'llll'}
      ]

    }
  },
  methods: {
    formatDateMoment(pattern) {
      if (!pattern) {
        return moment().format()
      }
      return moment().format(pattern)
    },
    formatDate(format) {
      return this.sampleDate.format(format)
    },
    formatNumber(value, format) {
      return numeral(value).format(format)
    },
    copyToClipboardData(input) {
      copyToClipboard(input)
        .then(() => {
          this.$q.notify({
            message: 'Copied to clipboard',
            color: 'positive',
            position: 'top'
          })
        })
        .catch(() => {
          // fail
        })
    },
    generateUid() {
      this.input2 = uid()
    }
  },
  mounted() {
    this.generateUid()
  }
})
</script>


<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
<style>
.remove_n .q-table {
  border-top: 0 !important;
}
</style>
