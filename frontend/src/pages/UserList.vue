<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <UserStatistics/>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <UserTable/>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import UserStatistics from "components/cards/User/UserStatistics.vue";
import UserTable from "components/cards/User/UserTable.vue";

export default defineComponent({
  name: 'UserList',
  components: {
    UserStatistics,
    UserTable
  }
})
</script>

<style>
.subtitle {
  font-size: 1.375rem !important;
  font-weight: 500;
  line-height: 1.875rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
