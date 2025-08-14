<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
        <EcommerceStatistics/>
      </div>
      <div class="col-lg-2 col-md-2 col-sm-12 col-xs-12" v-for="item in statisticsVerticalSimple">
        <q-card class="card_style no-shadow fit" bordered>
          <q-card-section class="text-center">
            <q-avatar size="45px" class="q-mb-lg q-ml-none" :text-color="item.text_color" :style="{'background-color':item.color}">
              <Icon :icon="item.icon"/>
            </q-avatar>
            <br/>
            <span class="text-weight-medium title q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{
                item.stats
              }}</span>
            <div class="text-weight-medium col-12 sub_title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
              {{ item.title }}
            </div>
          </q-card-section>
        </q-card>
      </div>


      <div class="col-lg-2 col-md-2 col-sm-12 col-xs-12">
        <CRMSales/>
      </div>
      <div class="col-lg-2 col-md-2 col-sm-6 col-xs-12">
        <CRMSessions/>
      </div>
      <div class="col-lg-2 col-md-2 col-sm-6 col-xs-12">
        <CRMTotalProfit/>
      </div>
      <div class="col-lg-2 col-md-2 col-sm-6 col-xs-12">
        <CRMTotalSales/>
      </div>
      <div class="col-lg-2 col-md-2 col-sm-6 col-xs-12">
        <EcommerceExpense/>
      </div>
      <div class="col-lg-2 col-md-2 col-sm-6 col-xs-12">
        <EcommerceProfit/>
      </div>


      <div class="col-lg-3 col-md-3 col-sm-6 col-xs-12" v-for="data in statisticsHorizontal">
        <q-card class="card_style no-shadow fit" bordered>
          <q-card-section class="q-pa-sm">
            <q-item>
              <q-item-section>
                <q-item-label>

            <span class="text-weight-medium title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{
                data.stats
              }}</span>
                </q-item-label>
                <q-item-label>

                  <div class="text-weight-medium col-12 sub_title"
                       :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
                    {{ data.title }}
                  </div>
                </q-item-label>
              </q-item-section>

              <q-item-section side>

                <q-avatar size="45px" class="q-ml-none"  :text-color="data.text_color" :style="{'background-color':data.color}">
                  <Icon :icon="data.icon"/>
                </q-avatar>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>


      <div class="col-lg-3 col-md-3 col-sm-6 col-xs-12" v-for="data in statisticsVertical">
        <CardStatisticsVerticalDynamic :data="data"/>
      </div>


      <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
        <AverageDailySales/>
      </div>
      <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
        <AnalyticsSalesOverview/>
      </div>
      <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
        <AverageDailyTraffic/>
      </div>
      <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
        <CRMStatistics/>
      </div>

      <div class="col-lg-2 col-md-2 col-sm-12 col-xs-12">
        <CRMTotalProfit/>
      </div>
      <div class="col-lg-2 col-md-2 col-sm-12 col-xs-12">
        <CRMTotalSales/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <CRMRevenueGrowth/>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <EcommerceLead/>
      </div>
    </div>
  </q-page>
</template>

<script>
import EcommerceStatistics from "components/cards/Ecommerce/EcommerceStatistics.vue";
import CRMTotalProfit from "components/cards/CRM/CRMTotalProfit.vue";
import CRMTotalSales from "components/cards/CRM/CRMTotalSales.vue";
import CRMRevenueGrowth from "components/cards/CRM/CRMRevenueGrowth.vue";
import EcommerceLead from "components/cards/Ecommerce/EcommerceLead.vue";
import AnalyticsSalesOverview from "components/cards/Analytics/AnalyticsSalesOverview.vue";
import CRMSales from "components/cards/CRM/CRMSales.vue";
import CRMSessions from "components/cards/CRM/CRMSessions.vue";
import EcommerceExpense from "components/cards/Ecommerce/EcommerceExpense.vue";
import CardStatisticsVertical from "components/cards/CardStatisticsVertical.vue";
import CardStatisticsVerticalDynamic from "components/cards/CardStatisticsVerticalDynamic.vue";
import EcommerceProfit from "components/cards/Ecommerce/EcommerceProfit.vue";
import AverageDailySales from "components/cards/CRM/AverageDailySales.vue";
import AverageDailyTraffic from "components/cards/CRM/AverageDailyTraffic.vue";
import CRMStatistics from "components/cards/CRM/CRMStatistics.vue";

export default {
  name: "CardStatistics",
  components: {
    CRMStatistics,
    AverageDailyTraffic,
    AverageDailySales,
    EcommerceProfit,
    CardStatisticsVerticalDynamic,
    CardStatisticsVertical,
    EcommerceExpense,
    CRMSessions,
    CRMSales,
    AnalyticsSalesOverview,
    EcommerceLead, CRMRevenueGrowth, CRMTotalSales, CRMTotalProfit, EcommerceStatistics
  },
  computed: {
    statisticsVertical() {
      return [
        {
          title: 'Subscribers Gained',
          color: this.$q.dark.isActive?'#3a3c64':'#e8e7fd',
          text_color: 'primary',
          icon: 'tabler-users',
          stats: '92.6k',
          height: 90,
          series: [{
            data: [
              200,
              60,
              300,
              140,
              230,
              120,
              400,
            ],
          }],
          chartOptions: {
            chart: {
              height: 90,
              type: 'area',
              toolbar: {show: false},
              sparkline: {enabled: true},
            },
            tooltip: {enabled: false},
            markers: {
              colors: 'transparent',
              strokeColors: 'transparent',
            },
            grid: {show: false},
            colors: ['#7367f0'],
            fill: {
              type: 'gradient',
              gradient: {
                shadeIntensity: 0.8,
                opacityFrom: 0.6,
                opacityTo: 0.1,
              },
            },
            dataLabels: {enabled: false},
            stroke: {
              width: 2,
              curve: 'smooth',
            },
            xaxis: {
              show: true,
              lines: {show: false},
              labels: {show: false},
              stroke: {width: 0},
              axisBorder: {show: false},
            },
            yaxis: {
              stroke: {width: 0},
              show: false,
            },
          },
        },
        {
          title: 'Quarterly Sales',
          color: this.$q.dark.isActive?'#4e394b':'#fde4e3',
          text_color: 'negative',
          icon: 'tabler-shopping-cart',
          stats: '36.5%',
          height: 90,
          series: [{
            data: [
              200,
              300,
              160,
              250,
              130,
              400,
            ],
          }],
          chartOptions: {
            chart: {
              height: 90,
              type: 'area',
              toolbar: {show: false},
              sparkline: {enabled: true},
            },
            tooltip: {enabled: false},
            markers: {
              colors: 'transparent',
              strokeColors: 'transparent',
            },
            grid: {show: false},
            colors: ['#ea5355'],
            fill: {
              type: 'gradient',
              gradient: {
                shadeIntensity: 0.8,
                opacityFrom: 0.6,
                opacityTo: 0.1,
              },
            },
            dataLabels: {enabled: false},
            stroke: {
              width: 2,
              curve: 'smooth',
            },
            xaxis: {
              show: true,
              lines: {show: false},
              labels: {show: false},
              stroke: {width: 0},
              axisBorder: {show: false},
            },
            yaxis: {
              stroke: {width: 0},
              show: false,
            },
          },
        },
        {
          title: 'Order Received',
          color: this.$q.dark.isActive?'#51454a':'#ffefe2',
          text_color: 'warning',
          icon: 'tabler-box',
          stats: '97.5k',
          height: 90,
          series: [{
            data: [
              350,
              500,
              310,
              460,
              280,
              400,
              300,
            ],
          }],
          chartOptions: {
            chart: {
              height: 90,
              type: 'area',
              toolbar: {show: false},
              sparkline: {enabled: true},
            },
            tooltip: {enabled: false},
            markers: {
              colors: 'transparent',
              strokeColors: 'transparent',
            },
            grid: {show: false},
            colors: ['#ff9e43'],
            fill: {
              type: 'gradient',
              gradient: {
                shadeIntensity: 0.8,
                opacityFrom: 0.6,
                opacityTo: 0.1,
              },
            },
            dataLabels: {enabled: false},
            stroke: {
              width: 2,
              curve: 'smooth',
            },
            xaxis: {
              show: true,
              lines: {show: false},
              labels: {show: false},
              stroke: {width: 0},
              axisBorder: {show: false},
            },
            yaxis: {
              stroke: {width: 0},
              show: false,
            },
          },
        },
        {
          title: 'Revenue Generated',
          color: this.$q.dark.isActive?'#324b50':'#e1f6e8',
          text_color: 'positive',
          icon: 'tabler-credit-card',
          stats: '97.5k',
          height: 90,
          series: [{
            data: [
              300,
              350,
              330,
              380,
              340,
              400,
              380,
            ],
          }],
          chartOptions: {
            chart: {
              height: 90,
              type: 'area',
              parentHeightOffset: 0,
              toolbar: {show: false},
              sparkline: {enabled: true},
            },
            tooltip: {enabled: false},
            markers: {
              colors: 'transparent',
              strokeColors: 'transparent',
            },
            grid: {show: false},
            colors: ['#ff9d43'],
            fill: {
              type: 'gradient',
              gradient: {
                shadeIntensity: 0.8,
                opacityFrom: 0.6,
                opacityTo: 0.1,
              },
            },
            dataLabels: {enabled: false},
            stroke: {
              width: 2,
              curve: 'smooth',
            },
            xaxis: {
              show: true,
              lines: {show: false},
              labels: {show: false},
              stroke: {width: 0},
              axisBorder: {show: false},
            },
            yaxis: {
              stroke: {width: 0},
              show: false,
            },
          },
        },
      ]
    },
    statisticsVerticalSimple() {
      return [
        {
          title: 'Orders',
          color: this.$q.dark.isActive?'#4e394b':'#fde4e3',
          text_color: 'negative',
          stats: '97.8k',
          icon: 'tabler-briefcase',
        },
        {
          title: 'Review',
          color: this.$q.dark.isActive?'#324b50':'#e1f6e8',
          text_color: 'positive',
          stats: '3.4k',
          icon: 'tabler-message-dots',
        },
      ]
    },
    statisticsHorizontal() {
      return [
        {
          title: 'CPU Usage',
          color: this.$q.dark.isActive?'#3a3c64':'#e8e7fd',
          icon: 'tabler-cpu',
          stats: '86%',
          text_color:'primary'
        },
        {
          title: 'Memory Usage',
          color: this.$q.dark.isActive?'#324b50':'#e1f6e8',
          icon: 'tabler-server',
          stats: '1.24gb',
          text_color:'positive'
        },
        {
          title: 'Downtime Ratio',
          color: this.$q.dark.isActive?'#4e394b':'#fde4e3',
          icon: 'tabler-chart-pie-2',
          stats: '0.2%',
          text_color:'negative'
        },
        {
          title: 'Total Profit',
          color: this.$q.dark.isActive?'#51454a':'#ffefe2',
          icon: 'tabler-alert-octagon',
          stats: '128',
          text_color:'warning'
        },
      ]
    }
  }
}
</script>

<style scoped>

.title {
  font-size: 1.125rem;
  line-height: 1.5rem;
}

.sub_title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
