<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="text-h5 color q-mb-md q-py-sm"><span class="text-weight-regular" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Permissions List</span>
    </div>
    <div class=" color q-mb-lg"><span class="text-weight-regular" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Each category (Basic, Professional, and Business) includes the four predefined roles shown below.</span>
    </div>
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <PermissionsTable/>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import PermissionsTable from "components/cards/RolesPermissions/PermissionsTable.vue";

export default defineComponent({
  name: 'InvoiceList',
  components: {
    PermissionsTable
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
