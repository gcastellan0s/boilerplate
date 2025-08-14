<template>
  <q-card style="height: 100%" class="card_style no-shadow box q-pa-none q-ma-none" bordered>
    <q-card-section class="q-pb-xs">
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="text-weight-medium title"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Sales by Countries</div>
          </q-item-label>
          <q-item-label>
            <div class="col-12 sub_title"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">62 Deliveries in Progress</div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense class="text-grey-6" icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pa-none">
      <q-tabs
        v-model="tab"
        dense
        align="justify"
        :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
        active-color="primary"
        :breakpoint="0"
        style="border-bottom: 1px solid lightgrey;"
      >
        <q-tab class="text-capitalize" name="new" label="New" />
        <q-tab class="text-capitalize" name="preparing" label="Preparing" />
        <q-tab class="text-capitalize" name="shipping" label="Shipping" />
      </q-tabs>
      <q-tab-panels class="q-px-md" v-model="tab" animated>
          <q-tab-panel name="new" class="q-pb-none">
            <q-timeline color="secondary">

              <q-timeline-entry
                color="green"
                icon="check"
              >
                <template v-slot:title>
                  <div class="text-caption text-weight-medium"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-9'">Myrtle Ullrich</div>
                </template>
                <template v-slot:subtitle>
                  <div style="color: darkgreen">SENDER</div>
                </template>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  101 Boulder, California(CA), 95959
                </div>
              </q-timeline-entry>

              <q-timeline-entry
                color="primary"
                icon="map"
              >
                <template v-slot:title>
                  <div class="text-caption text-weight-medium"  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-9'">Barry Schowalter</div>
                </template>
                <template v-slot:subtitle>
                  <div class="text-primary">RECEIVER</div>
                </template>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  939 Orange, California(CA),92118
                </div>
              </q-timeline-entry>
            </q-timeline>

            <div style="border-top: 1px dashed lightgrey" />

            <q-timeline color="secondary">

              <q-timeline-entry
                color="green"
                icon="check"
              >
                <template v-slot:title>
                  <div class="text-caption text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-9'">Myrtle Ullrich</div>
                </template>
                <template v-slot:subtitle>
                  <div style="color: darkgreen">SENDER</div>
                </template>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  101 Boulder, California(CA), 95959
                </div>
              </q-timeline-entry>

              <q-timeline-entry
                color="primary"
                icon="map"
              >
                <template v-slot:title>
                  <div class="text-caption text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-9'">Barry Schowalter</div>
                </template>
                <template v-slot:subtitle>
                  <div class="text-primary">RECEIVER</div>
                </template>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  939 Orange, California(CA),92118
                </div>
              </q-timeline-entry>
            </q-timeline>
          </q-tab-panel>

          <q-tab-panel name="preparing" class="q-pb-none">
            <q-timeline color="secondary">

              <q-timeline-entry
                color="green"
                icon="check"
              >
                <template v-slot:title>
                  <div class="text-caption text-weight-medium text-grey-9">Barry Schowalter</div>
                </template>
                <template v-slot:subtitle>
                  <div style="color: darkgreen">SENDER</div>
                </template>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  939 Orange, California(CA),92118
                </div>
              </q-timeline-entry>

              <q-timeline-entry
                color="primary"
                icon="map"
              >
                <template v-slot:title>
                  <div class="text-caption text-weight-medium text-grey-9">Myrtle Ullrich</div>
                </template>
                <template v-slot:subtitle>
                  <div class="text-primary">RECEIVER</div>
                </template>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  101 Boulder, California(CA), 95959
                </div>
              </q-timeline-entry>
            </q-timeline>

            <hr style="border-top: 1px dashed lightgrey" />

            <q-timeline color="secondary">

              <q-timeline-entry
                color="green"
                icon="check"
              >
                <template v-slot:title>
                  <div class="text-caption text-weight-medium text-grey-9">Veronica Herman</div>
                </template>
                <template v-slot:subtitle>
                  <div style="color: darkgreen">SENDER</div>
                </template>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  162 Windsor, California(CA), 95492
                </div>
              </q-timeline-entry>

              <q-timeline-entry
                color="primary"
                icon="map"
              >
                <template v-slot:title>
                  <div class="text-caption text-weight-medium text-grey-9">Helen Jacobs</div>
                </template>
                <template v-slot:subtitle>
                  <div class="text-primary">RECEIVER</div>
                </template>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  487 Sunset, California(CA), 94043
                </div>
              </q-timeline-entry>
            </q-timeline>
          </q-tab-panel>

          <q-tab-panel name="shipping" class="q-pb-none">
            <q-timeline color="secondary">

              <q-timeline-entry
                color="green"
                icon="check"
              >
                <template v-slot:title>
                  <div class="text-caption text-weight-medium text-grey-9">Veronica Herman</div>
                </template>
                <template v-slot:subtitle>
                  <div style="color: darkgreen">SENDER</div>
                </template>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  101 Boulder, California(CA), 95959
                </div>
              </q-timeline-entry>

              <q-timeline-entry
                color="primary"
                icon="map"
              >
                <template v-slot:title>
                  <div class="text-caption text-weight-medium text-grey-9">Barry Schowalter</div>
                </template>
                <template v-slot:subtitle>
                  <div class="text-primary">RECEIVER</div>
                </template>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  939 Orange, California(CA),92118
                </div>
              </q-timeline-entry>
            </q-timeline>

            <hr style="border-top: 1px dashed lightgrey" />

            <q-timeline color="secondary">

              <q-timeline-entry
                color="green"
                icon="check"
              >
                <template v-slot:title>
                  <div class="text-caption text-weight-medium text-grey-9">Myrtle Ullrich</div>
                </template>
                <template v-slot:subtitle>
                  <div style="color: darkgreen">SENDER</div>
                </template>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  162 Windsor, California(CA), 95492
                </div>
              </q-timeline-entry>

              <q-timeline-entry
                color="primary"
                icon="map"
              >
                <template v-slot:title>
                  <div class="text-caption text-weight-medium text-grey-9">Helen Jacobs</div>
                </template>
                <template v-slot:subtitle>
                  <div class="text-primary">RECEIVER</div>
                </template>
                <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                  487 Sunset, California(CA), 94043
                </div>
              </q-timeline-entry>
            </q-timeline>
          </q-tab-panel>
        </q-tab-panels>
    </q-card-section>
  </q-card>
</template>

<script>
import {Icon} from "@iconify/vue/dist/iconify";

export default {
  name: "EcommerceSalesByCountries",
  components: {Icon},
  data() {
    return {
      tab:'new',
      monthlyCampaignState: [
        {
          avatarColor: 'green-1',
          avatarIcon: 'tabler:mail',
          title: 'Apple iPhone 13',
          sub_title: 'Item: #FXZ-4567',
          count: '$999.29',
        },
        {
          avatarColor: 'light-blue-1',
          avatarIcon: 'tabler:link',
          title: 'Nike Air Jordan',
          sub_title: 'Item: #FXZ-3456',
          count: '$72.40',
        },
        {
          avatarColor: 'lime-1',
          avatarIcon: 'tabler:click',
          title: 'Beats Studio 2',
          sub_title: 'Item: #FXZ-9485',
          count: '$99',
        },
        {
          avatarColor: 'lime-1',
          avatarIcon: 'tabler:click',
          title: 'Apple Watch Series 7',
          sub_title: 'Item: #FXZ-2345',
          count: '$249.99',
        },
        {
          avatarColor: 'lime-1',
          avatarIcon: 'tabler:click',
          title: 'Amazon Echo Dot',
          sub_title: 'Item: #FXZ-8959',
          count: '$79.40',
        },
        {
          avatarColor: 'lime-1',
          avatarIcon: 'tabler:click',
          title: 'Play Station Console',
          sub_title: 'Item: #FXZ-7892',
          count: '$129.48',
        }
      ],
      data: {
        series: [ { "data": [ 40, 95, 60, 45, 90, 50, 75 ] } ],
        chartOptions: { "chart": { "type": "bar", "toolbar": { "show": false } }, "tooltip": { "enabled": false }, "plotOptions": { "bar": { "barHeight": "60%", "columnWidth": "60%", "startingShape": "rounded", "endingShape": "rounded", "borderRadius": 4, "distributed": true } }, "grid": { "show": false, "padding": { "top": -20, "bottom": 0, "left": -10, "right": -10 } }, "colors": [ "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240, 1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)" ], "dataLabels": { "enabled": false }, "legend": { "show": false }, "xaxis": { "categories": [ "Mo", "Tu", "We", "Th", "Fr", "Sa", "Su" ], "axisBorder": { "show": false }, "axisTicks": { "show": false }, "labels": { "style": { "colors": "rgba(47,43,61,0.42)", "fontSize": "13px" } }, "convertedCatToNumeric": false }, "yaxis": { "labels": { "show": false } } },
      }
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
.q-timeline__title {
  margin-bottom: 2px !important;
}
.q-timeline__subtitle {
  margin-bottom: 2px !important;
}
.q-timeline__content {
  padding-bottom: 10px !important;
}
</style>
