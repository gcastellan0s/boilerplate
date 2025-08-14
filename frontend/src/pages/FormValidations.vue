<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <SimpleFormValidation/>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <MultipleFormValidation/>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <ValidationTypes/>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import {Icon} from "@iconify/vue/dist/iconify";
import SimpleFormValidation from "components/form-validation/SimpleFormValidation.vue";
import MultipleFormValidation from "components/form-validation/MultipleFormValidation.vue";
import ValidationTypes from "components/form-validation/ValidationTypes.vue";

export default defineComponent({
  name: 'FormValidations',
  components: {
    ValidationTypes,
    MultipleFormValidation,
    SimpleFormValidation,
    Icon
  }
})
</script>

<style>

.title {
  line-height: 1.25rem;
}
</style>
