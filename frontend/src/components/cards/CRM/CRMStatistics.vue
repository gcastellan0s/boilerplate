<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="">
      <div class="title font-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
        Statistics
        <span class="float-right subtitle q-mb-xs" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'"><q-btn flat
                                                                                                                  dense>
            <q-avatar size="30px">
              <Icon icon="tabler:dots-vertical"/>
            </q-avatar></q-btn></span>
      </div>
    </q-card-section>
    <q-card-section class="q-pa-none">

      <q-item dense>
        <q-item-section class="text_base" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">1.2k new subscriber
        </q-item-section>
        <q-item-section side>
          <q-chip dense square color="green-1" text-color="green">
            +15.2%
          </q-chip>
        </q-item-section>
      </q-item>
      <q-item dense>
        <q-item-section class="text_base2" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">1.2k new subscriber</q-item-section>
        <q-item-section side>85%</q-item-section>
      </q-item>
      <q-item dense>
        <q-linear-progress rounded size="md" class=""
                           :value="85/100"
        />
      </q-item>
      <q-item dense>
        <q-item-section class="text_base" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          Orders Received
        </q-item-section>
        <q-item-section side>
          <q-chip dense square color="green-1" text-color="green">
            +38%
          </q-chip>
        </q-item-section>
      </q-item>
      <q-item dense>
        <q-item-section class="text_base2" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">2.4k new orders</q-item-section>
        <q-item-section side>65%</q-item-section>
      </q-item>
      <q-item dense>
        <q-linear-progress color="cyan-9" rounded size="md" class=""
                           :value="65/100"
        />
      </q-item>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  name: "CRMStatistics"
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

.text_base {
  font-size: 0.9375rem;
  line-height: 1.3125rem;
  font-weight: 500 !important;
}

.text_base2 {
  font-size: 0.8375rem;
  line-height: 1.3125rem;
  font-weight: 400 !important;
}

</style>
