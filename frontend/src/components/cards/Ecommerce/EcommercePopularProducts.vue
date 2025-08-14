<template>
  <q-card style="height: 100%" class="card_style no-shadow box q-pa-none q-ma-none" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="text-weight-medium title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Popular
              Products
            </div>
          </q-item-label>
          <q-item-label>
            <div class=" col-12 sub_title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Total 10.4k
              Visitors
            </div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense class="text-grey-6" icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pa-sm">
      <q-list class="card-list">
        <q-item
          v-for="state in monthlyCampaignState"
          :key="state.title"
          class="q-mt-md"
        >
          <q-item-section side>
            <q-avatar
              size="34" rounded
            >
              <img :src="state.avatarImg" alt=""/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ state.title }}
              <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">{{ state.sub_title }}
              </div>
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <span
              :class="`font-weight-medium text-${state.statsColor}`">
              <span class="font-weight-medium text-subtitle1"
                    :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ state.count }}</span>
            </span>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
  </q-card>
</template>

<script>
import amazonEchoDot from '../../../assets/eCommerce/amazon-echo-dot.png'
import appleWatch from '../../../assets/eCommerce/apple-watch.png'
import headphone from '../../../assets/eCommerce/headphone.png'
import iphone from '../../../assets/eCommerce/iphone.png'
import nike from '../../../assets/eCommerce/nike.png'
import sonyDualsense from '../../../assets/eCommerce/sony-dualsense.png'
import {Icon} from "@iconify/vue/dist/iconify";

export default {
  name: "EcommercePopularProducts",
  components: {Icon},
  data() {
    return {
      monthlyCampaignState: [
        {
          avatarColor: 'green-1',
          avatarImg: iphone,
          title: 'Apple iPhone 13',
          sub_title: 'Product Code: FXZ-4567',
          count: '$999.29',
        },
        {
          avatarColor: 'light-blue-1',
          avatarImg: nike,
          title: 'Nike Air Jordan',
          sub_title: 'Product Code: FXZ-3456',
          count: '$72.40',
        },
        {
          avatarColor: 'lime-1',
          avatarImg: headphone,
          title: 'Beats Studio 2',
          sub_title: 'Product Code: FXZ-9485',
          count: '$99',
        },
        {
          avatarColor: 'lime-1',
          avatarImg: appleWatch,
          title: 'Apple Watch Series 7',
          sub_title: 'Product Code: FXZ-2345',
          count: '$249.99',
        },
        {
          avatarColor: 'lime-1',
          avatarImg: amazonEchoDot,
          title: 'Amazon Echo Dot',
          sub_title: 'Product Code: FXZ-8959',
          count: '$79.40',
        },
        {
          avatarColor: 'lime-1',
          avatarImg: sonyDualsense,
          title: 'PlayStation Console',
          sub_title: 'Product Code: FXZ-7892',
          count: '$129.48',
        }
      ],
      data: {
        series: [{"data": [40, 95, 60, 45, 90, 50, 75]}],
        chartOptions: {
          "chart": {"type": "bar", "toolbar": {"show": false}},
          "tooltip": {"enabled": false},
          "plotOptions": {
            "bar": {
              "barHeight": "60%",
              "columnWidth": "60%",
              "startingShape": "rounded",
              "endingShape": "rounded",
              "borderRadius": 4,
              "distributed": true
            }
          },
          "grid": {"show": false, "padding": {"top": -20, "bottom": 0, "left": -10, "right": -10}},
          "colors": ["rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)", "rgba(115,103,240, 1)", "rgba(115,103,240,0.1)", "rgba(115,103,240,0.1)"],
          "dataLabels": {"enabled": false},
          "legend": {"show": false},
          "xaxis": {
            "categories": ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
            "axisBorder": {"show": false},
            "axisTicks": {"show": false},
            "labels": {"style": {"colors": "rgba(47,43,61,0.42)", "fontSize": "13px"}},
            "convertedCatToNumeric": false
          },
          "yaxis": {"labels": {"show": false}}
        },
      }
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

.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}
</style>
