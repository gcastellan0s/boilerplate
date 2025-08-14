<template>
  <q-carousel
    animated
    v-model="slide"
    navigation
    infinite
    vertical
    class="fit card_style"
    :autoplay="autoplay"
    transition-prev="slide-right"
    transition-next="slide-left"
    @mouseenter="autoplay = false"
    @mouseleave="autoplay = true"
  >
    <template v-for="(item, item_index) in websiteAnalytics">
      <q-carousel-slide :name="item_index+1" class="q-pa-none q-ma-none">
        <q-card class="bg-primary no-shadow card_style no-border" :dark="false">
          <div class="row">
            <div class="col-8">
              <q-card-section class="">
                <div class="text-h5" :class="$q.dark.isActive ?'text-white':'text-white'">
                  Site Performance Metrics
                </div>
                <div class="text-subtitle1 q-mt-sm" :class="$q.dark.isActive ?'text-white':'text-white'">
                  The conversion rate is a total of 28.5%.
                </div>
                <div class="text-h6 q-mt-md" :class="$q.dark.isActive ?'text-white':'text-white'">
                  {{ item.name }}
                </div>
                <div class="row">
                  <template v-for="d in item.data">
                    <div class="col-6">
                      <q-chip
                        class="font-weight-medium me-2"
                        square
                        style="background: #685ed8 !important;color: white !important;"
                      >
                        {{ d.number }}
                      </q-chip>
                      <span :class="$q.dark.isActive ?'text-white':'text-white'">{{ d.text }}</span
                      ></div>
                  </template>
                </div>
              </q-card-section>
            </div>
            <div class="col-4">
              <q-card-section>
                <q-img
                  :src="item.slideImg"
                  style="filter: drop-shadow(0 4px 40px rgba(0, 0, 0, 40%));"
                  alt=""
                ></q-img>
              </q-card-section>
            </div>
          </div>
        </q-card>
      </q-carousel-slide>
    </template>
  </q-carousel>
</template>

<script>
import {ref} from 'vue'

import sliderBar1 from '../../assets/illustrations/sidebar-pic-1.png'
import sliderBar2 from '../../assets/illustrations/sidebar-pic-2.png'
import sliderBar3 from '../../assets/illustrations/sidebar-pic-3.png'

const websiteAnalytics = [
  {
    name: 'Traffic',
    slideImg: sliderBar1,
    data: [
      {
        number: '5.5k',
        text: 'Sessions',
      },
      {
        number: '8.1k',
        text: 'Page Views',
      },
      {
        number: '8.2k',
        text: 'Leads',
      },
      {
        number: '72%',
        text: 'Conversions',
      },
    ],
  },
  {
    name: 'Spending',
    slideImg: sliderBar2,
    data: [
      {
        number: '20h',
        text: 'Spend',
      },
      {
        number: '110',
        text: 'Order Size',
      },
      {
        number: '12',
        text: 'Order',
      },
      {
        number: '28k',
        text: 'Items',
      },
    ],
  },
  {
    name: 'Revenue Sources',
    slideImg: sliderBar3,
    data: [
      {
        number: '668',
        text: 'Direct',
      },
      {
        number: '800',
        text: 'Organic',
      },
      {
        number: '652',
        text: 'Referral',
      },
      {
        number: '1.5k',
        text: 'Campaign',
      },
    ],
  },
]
export default {
  name: "AnalyticsWebsiteAnalytics",
  setup() {
    return {
      websiteAnalytics,
      slide: ref(1),
      autoplay: ref(true)
    }
  }
}
</script>
