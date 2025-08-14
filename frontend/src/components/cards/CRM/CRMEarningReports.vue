<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="q-pa-lg row">
      <div class="heading col-12" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Financial Summary
      </div>
      <span class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Annual Financial</span>
    </q-card-section>

    <q-card-section class="q-pt-none">
      <div class="row items-start">
        <div v-for="item in data.earning_report_items" class="col q-px-sm">
          <q-card class="flex flex-center cursor-pointer no-shadow earning_report_item_border card_style fit"
                  :style="selected_item==item.name?{'border':' 1px solid #7367f0'}:{'border':' 1px dashed #9ca0bb'}"
                  @click="item.name!='Add'?selected_item=item.name:{}">
            <q-card-section class="text-center">
              <div class="heading col-12"
                   :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                <q-avatar
                  :text-color="$q.dark.isActive ? (selected_item==item.name?'primary':'dark_text') : 'text-grey-8'"
                  rounded
                  :color="$q.dark.isActive?(selected_item==item.name?'light-blue-4':'grey-9'):'bg-grey-2'" dark
                >
                  <Icon :icon="item.icon"/>
                </q-avatar>
              </div>
              <div class="text-weight-medium q-mt-xs"
                   :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">{{ item.name }}
              </div>
            </q-card-section>
          </q-card>
        </div>
      </div>
      <div class="row">
        <div class="col-12">
          <VueApexCharts
            :options="chartOptions"
            :series="series"
            height="240"
          />
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  name: "CRMEarningReports",
  data() {
    return {
      data: {
        icon: 'tabler:credit-card',
        earning_report_items: [
          {name: "New Orders", icon: "tabler:shopping-cart"},
          {name: "Total Sales", icon: "tabler:chart-bar"},
          {name: "Net Profit", icon: "tabler:currency-dollar"},
          {name: "Revenue", icon: "tabler:chart-pie-2"},
          {name: "Add Item", icon: "tabler:plus"}
        ]

      },
      selected_item: 'New Orders',
      earningsReports: [
        {
          color: '#7367F0',
          icon: 'tabler:currency-dollar',
          title: 'Total Earnings',
          amount: '$789.12',
          progress: '70',
        },
        {
          color: '#00CFE8',
          icon: 'tabler:chart-pie-2',
          title: 'Net Profit',
          amount: '$456.78',
          progress: '50',
        },
        {
          color: '#EA5455',
          icon: 'tabler:brand-paypal',
          title: 'Total Expenses',
          amount: '$98.34',
          progress: '80',
        },
      ]
    }
  },
  computed: {
    chartOptions() {
      return {
        "chart": {"parentHeightOffset": 0, "type": "bar", "toolbar": {"show": false}},
        "plotOptions": {
          "bar": {
            "columnWidth": "32%",
            "startingShape": "rounded",
            "borderRadius": 4,
            "distributed": true,
            "dataLabels": {"position": "top"}
          }
        },
        "grid": {"show": false, "padding": {"top": 0, "bottom": 0, "left": -10, "right": -10}},
        "colors": ["rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)"],
        "dataLabels": {
          "enabled": true,
          "offsetY": -25,
          "style": {
            "fontSize": "15px",
            "colors": [this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.78)"],
            "fontWeight": "600",
            "fontFamily": "Public Sans"
          }
        },
        "legend": {"show": false},
        "tooltip": {"enabled": false},
        "xaxis": {
          "categories": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
          "axisBorder": {"show": true, "color": "rgba(47,43,61,0.16)"},
          "axisTicks": {"show": false},
          "labels": {
            "style": {
              "colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)",
              "fontSize": "13px",
              "fontFamily": "Public Sans"
            }
          }
        },
        "yaxis": {
          "labels": {
            "offsetX": -15,
            "style": {
              "fontSize": "13px",
              "colors": this.$q.dark.isActive ? "rgba(208,212,241,0.42)" : "rgba(47,43,61,0.42)",
              "fontFamily": "Public Sans"
            },
            "min": 0,
            "max": 60000,
            "tickAmount": 6
          }
        },
        "responsive": [{
          "breakpoint": 1441,
          "options": {"plotOptions": {"bar": {"columnWidth": "41%"}}}
        }, {
          "breakpoint": 590,
          "options": {
            "plotOptions": {"bar": {"columnWidth": "61%"}},
            "yaxis": {"labels": {"show": false}},
            "grid": {"padding": {"right": 0, "left": -20}},
            "dataLabels": {"style": {"fontSize": "12px", "fontWeight": "400"}}
          }
        }]
      }
    },
    series() {
      if (this.selected_item === 'New Orders') {
        return [{"data": [28, 10, 45, 38, 15, 30, 35, 30, 8]}]
      }
      if (this.selected_item === 'Total Sales') {
        return [{"data": [35, 25, 15, 40, 42, 25, 48, 8, 30]}]
      }
      if (this.selected_item === 'Net Profit') {
        return [{"data": [10, 22, 27, 33, 42, 32, 27, 22, 8]}]
      }
      if (this.selected_item === 'Revenue') {
        return [{"data": [5, 9, 12, 18, 20, 25, 30, 36, 48]}]
      }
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

.heading {
  font-weight: 500 !important;
  font-size: 1.125rem;
  line-height: 1.37;
}

.earning_report_item_border {
  border: 1px dashed #dbdade;
  height: 100px !important;
}
</style>
