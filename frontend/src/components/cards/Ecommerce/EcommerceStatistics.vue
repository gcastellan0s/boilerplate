<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="q-px-lg q-pt-lg">
      <div class="title font-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">
        Statistics
        <span class="float-right subtitle q-mb-xs" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Updated 1 month ago</span>
      </div>
    </q-card-section>
    <q-card-section class="">
      <div class="row">
        <div class="col-lg-3 col-md-3 col-sm-6 col-xs-6" v-for="item in items">
          <q-item>
            <q-item-section side>
              <q-avatar
                size="34" round
                :style="{'background-color':item.color}" :text-color="item.avatarColor"
              >
                <Icon :icon="item.icon" alt="Avatar"/>
              </q-avatar>
            </q-item-section>

            <q-item-section>
              <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
                {{ item.stats }}
              </q-item-label>
              <q-item-label caption>
                {{ item.title }}
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  name: "EcommerceStatistics",
  computed: {
    items() {
      return [
        {
          "title": "Total Sales",
          "stats": "245k",
          "icon": "tabler-chart-pie-2",
          "text_color": "primary",
          "color": this.$q.dark.isActive ? "#3a3c64" : "#e8e7fd"
        },
        {
          "title": "Active Customers",
          "stats": "9.127k",
          "icon": "tabler-users",
          "text_color": "info",
          "color": this.$q.dark.isActive ? "#314d63" : "#e1f8fc"
        },
        {
          "title": "Product Inventory",
          "stats": "1.869k",
          "icon": "tabler-shopping-cart",
          "text_color": "negative",
          "color": this.$q.dark.isActive ? "#4e394b" : "#fde4e3"
        },
        {
          "title": "Total Revenue",
          "stats": "$10,126",
          "icon": "tabler-currency-dollar",
          "text_color": "positive",
          "color": this.$q.dark.isActive ? "#324b50" : "#e1f6e8"
        }
      ]

    }
  }
}
</script>

<style scoped>
.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}

.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}

.list_title {
  font-size: 1.125rem !important;
  font-weight: 500;
  line-height: 1.5rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}
</style>
