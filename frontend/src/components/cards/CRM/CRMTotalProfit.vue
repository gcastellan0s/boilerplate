<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="q-px-lg q-pt-lg q-pb-none row">
      <q-avatar
        size="34" rounded
        text-color="negative" :style="{'background-color':($q.dark.isActive ?'#4e394b' : '#fde4e3')}"
      >
        <Icon color="red" :icon="data.icon"/>
      </q-avatar>
    </q-card-section>
    <q-card-section class="q-px-lg q-pt-md q-pb-none row">
      <div class="heading col-12" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Net Earnings
      </div>
      <span class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">Previous Week</span>
    </q-card-section>
    <q-card-section class="q-px-lg q-pt-none">
      <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
        <div class="text-weight-medium q-pt-xs">1.28k</div>
        <div class="text-grey q-pt-sm">
          <q-chip dense square color="grey-2" class="text-weight-medium" text-color="grey">
            -12.2%
          </q-chip>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  name: "CRMTotalProfit",
  data() {
    return {
      data: {
        icon: 'tabler:currency-dollar',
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


.custom_margin_top {
  margin-top: -40px;
}

.revenue_item {
  position: absolute;
  bottom: 22px;
  left: 22px;
}
</style>
