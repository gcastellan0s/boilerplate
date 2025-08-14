<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="q-pb-none">
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-weight-medium title">Topic you are interested in</div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense class="text-grey-6" icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pt-none">
      <div class="row">
        <div class="col-md-6 col-lg-6 col-sm-12 col-xs-12">
          <VueApexCharts
            :options="chartOptions"
            :series="series"
            height="270"
          />
        </div>
        <div class="col-md-6 col-lg-6 col-sm-12 col-xs-12">
          <div class="row">
            <div class="col-6 q-py-sm" v-for="item in chartData">
              <q-item class="q-ml-md">
                <q-item-section side top class="q-mt-sm">
                  <q-icon :style="'color:' + item.color" size="14px" name="circle"/>
                </q-item-section>
                <q-item-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'" class="text-subtitle1">{{ item.label }}
                  <br>
                  <span class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">{{ item.val }}%</span>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
const chart_data = [{label: "UI Design", val: 35, color: "#887ef2"}, {label: "UX Design", val: 20, color: "#4dd7eb"}, {
  label: "Music",
  val: 14,
  color: "#56d085"
}, {label: "Animation", val: 12, color: "#b5b7ba"}, {
  label: "React",
  val: 10,
  color: "#ee6f6f"
}, {label: "SEO", val: 9, color: "#ffad62"}]
export default {
  name: "AcademyTopicInterested",
  data() {
    return {
      chart_data,
      chartOptions: {
        chart: {height: 360, type: 'bar', toolbar: {show: false}},
        plotOptions: {
          bar: {
            horizontal: true,
            barHeight: '80%',
            distributed: true,
            startingShape: 'rounded',
            borderRadius: 7
          }
        },
        grid: {
          strokeDashArray: 10,
          borderColor: 'grey',
          xaxis: {lines: {show: true}},
          yaxis: {lines: {show: false}},
          padding: {top: -25, bottom: -12}
        },
        colors: ['#887ef2', '#4dd7eb', '#56d085', '#b5b7ba', '#ee6f6f', '#ffad62'],
        dataLabels: {
          enabled: true,
          style: {colors: ['#fff'], fontWeight: 200, fontSize: '13px', fontFamily: 'Public Sans'},
          formatter: function (val, opts) {
            return chart_data.find(function (item) {
              return item.val === val
            }).label;
          },
          offsetX: 0,
          dropShadow: {enabled: false}
        },
        labels: ['UI Design', 'UX Design', 'Music', 'Animation', 'React', 'SEO'],
        series: [{data: [35, 20, 14, 12, 10, 9]}],
        xaxis: {
          categories: ['6', '5', '4', '3', '2', '1'],
          axisBorder: {show: false},
          axisTicks: {show: false},
          labels: {
            style: {colors: 'grey', fontSize: '13px'}, formatter: function (val) {
              return `${val}%`;
            }
          }
        },
        yaxis: {max: 35, labels: {style: {colors: ['#a5a3ae'], fontFamily: 'Public Sans', fontSize: '13px'}}},
        tooltip: {
          enabled: true,
          style: {fontSize: '12px'},
          onDatasetHover: {highlightDataSeries: false},
          custom: function ({series, seriesIndex, dataPointIndex, w}) {
            return '<div class="px-3 py-2">' + '<span>' + series[seriesIndex][dataPointIndex] + '%</span>' + '</div>';
          }
        },
        legend: {show: false}
      },
      series: [{"data": [35, 20, 14, 12, 10, 9]}],
    }
  }
}
</script>

<style scoped>
.list_title {
  font-size: 0.9375rem;
}

.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}

.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
