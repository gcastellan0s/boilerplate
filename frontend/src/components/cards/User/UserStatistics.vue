<template>
  <div class="row q-col-gutter-lg">
    <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
      <q-card class="shadow_custom q-pa-sm q-pa-none q-ma-none">
        <q-card-section class="">
          <q-item class="q-pa-none">
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="text-subtitle1">
                Session
              </q-item-label>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-h6">
                21,459 <span class="text-positive text-subtitle1">( + 29%)</span>
              </q-item-label>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="text-subtitle1">
                Last week analytics
              </q-item-label>
            </q-item-section>
            <q-item-section side top>
              <q-avatar
                size="34" class="q-mr-sm" square style="border-radius: 10px"
                :style="{'background-color':$q.dark.isActive ? '#3a3c64' : '#e8e7fd'}" :text-color="'primary'"
              >
                <Icon icon="tabler:user" alt="Avatar"/>
              </q-avatar>
            </q-item-section>
          </q-item>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
      <q-card class="shadow_custom q-pa-sm q-pa-none q-ma-none">
        <q-card-section class="">
          <q-item class="q-pa-none">
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="text-subtitle1">
                Active Subscribers
              </q-item-label>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-h6">
                2,137 <span class="text-positive text-subtitle1">( + 23%)</span>
              </q-item-label>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="text-subtitle1">
                Last week analytics
              </q-item-label>
            </q-item-section>
            <q-item-section side top>
              <q-avatar
                size="34" class="q-mr-sm" square style="border-radius: 10px"
                :style="{'background-color':$q.dark.isActive ? '#4e394b' : '#fde4e3'}" :text-color="'negative'"
              >
                <Icon icon="tabler:user-plus" alt="Avatar"/>
              </q-avatar>
            </q-item-section>
          </q-item>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
      <q-card class="shadow_custom q-pa-sm q-pa-none q-ma-none">
        <q-card-section class="">
          <q-item class="q-pa-none">
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="text-subtitle1">
                Engaged Users
              </q-item-label>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-h6">
                9,632 <span class="text-negative text-subtitle1">( -19%)</span>
              </q-item-label>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="text-subtitle1">
                Last week analytics
              </q-item-label>
            </q-item-section>
            <q-item-section side top>
              <q-avatar
                size="34" class="q-mr-sm" square style="border-radius: 10px"
                :style="{'background-color':$q.dark.isActive ? '#51454a' : '#ffefe2'}" :text-color="'warning'"
              >
                <Icon icon="tabler:user-check" alt="Avatar"/>
              </q-avatar>
            </q-item-section>
          </q-item>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
      <q-card class="shadow_custom q-pa-sm q-pa-none q-ma-none">
        <q-card-section class="">
          <q-item class="q-pa-none">
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="text-subtitle1">
                Users in Progress
              </q-item-label>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-h6">
                237 <span class="text-positive text-subtitle1">( + 42%)</span>
              </q-item-label>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" class="text-subtitle1">
                Last week analytics
              </q-item-label>
            </q-item-section>
            <q-item-section side top>
              <q-avatar
                size="34" class="q-mr-sm" square style="border-radius: 10px"
                :style="{'background-color':$q.dark.isActive ? '#314d63' : '#e1f8fc'}" :text-color="'info'"
              >
                <Icon icon="tabler:user-question" alt="Avatar"/>
              </q-avatar>
            </q-item-section>
          </q-item>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script>
export default {
  name: "UserStatistics"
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
