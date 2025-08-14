<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="title" :class="$q.dark.isActive ? 'dark_text' : ''">Sales by Countries</div>
          </q-item-label>
          <q-item-label>
            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="subtitle">Monthly Sales Overview</div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pa-sm">
      <q-list class="card-list">
        <q-item
          v-for="country in salesByCountries"
          :key="country.stats"
        >
          <q-item-section side>
            <q-avatar
              size="34"
              :color="country.avatarColor"
            >
              <img :src="country.avatarImg" alt="Avatar"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ country.stats }}
            </q-item-label>
            <q-item-label caption :class="$q.dark.isActive ? 'dark_text' : ''">
              {{ country.subtitle }}
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <div
              :class="`font-weight-medium ${country.profitLoss > 0 ? 'text-positive' : 'text-red'}`">

              <q-avatar rounded size="22px">
                <Icon
                  :icon="country.profitLoss > 0 ? 'tabler:chevron-up' : 'tabler:chevron-down'"
                  size="22px"
                  class="q-mr-xs"
                />
              </q-avatar>
              <span class="font-weight-bold">{{ Math.abs(country.profitLoss) }}%</span>
            </div>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
  </q-card>
</template>

<script>
import auFlag from 'assets/icons/countries/au.png'
import brFlag from 'assets/icons/countries/br.png'
import cnFlag from 'assets/icons/countries/cn.png'
import frFlag from 'assets/icons/countries/fr.png'
import inFlag from 'assets/icons/countries/in.png'
import usFlag from 'assets/icons/countries/us.png'

export default {
  name: "AnalyticsSalesByCountries",
  data() {
    return {
      salesByCountries: [
        {
          "avatarImg": usFlag,
          "stats": "$2.45",
          "subtitle": "United States",
          "profitLoss": 5.8
        },
        {
          "avatarImg": brFlag,
          "stats": "$4.78",
          "subtitle": "Brazil",
          "profitLoss": -6.2
        },
        {
          "avatarImg": inFlag,
          "stats": "$1.48",
          "subtitle": "India",
          "profitLoss": 22.3
        },
        {
          "avatarImg": auFlag,
          "stats": "$2.12",
          "subtitle": "Australia",
          "profitLoss": -31.9
        },
        {
          "avatarImg": frFlag,
          "stats": "$2.45",
          "subtitle": "France",
          "profitLoss": 6.2
        },
        {
          "avatarImg": cnFlag,
          "stats": "$1.90",
          "subtitle": "China",
          "profitLoss": 4.8
        }
      ]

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
