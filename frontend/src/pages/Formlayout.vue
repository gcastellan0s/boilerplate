<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <HorizontalForm />
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <HorizontalFormIcon/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <VerticalForm/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <VerticalFormIcon/>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <MultipleColumn/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <FormHint/>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <FormValidation/>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <FormWithTabs/>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <CollapsibleSection/>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import {Icon} from "@iconify/vue/dist/iconify";
import HorizontalForm from "components/form-layout/HorizontalForm.vue";
import HorizontalFormIcon from "components/form-layout/HorizontalFormIcon.vue";
import VerticalForm from "components/form-layout/VerticalForm.vue";
import VerticalFormIcon from "components/form-layout/VerticalFormIcon.vue";
import MultipleColumn from "components/form-layout/MultipleColumn.vue";
import FormHint from "components/form-layout/FormHint.vue";
import FormValidation from "components/form-layout/FormValidation.vue";
import FormWithTabs from "components/form-layout/FormWithTabs.vue";
import CollapsibleSection from "components/form-layout/CollapsibleSection.vue";

export default defineComponent({
  name: 'AdvanceCard',
  components: {
    CollapsibleSection,
    FormWithTabs,
    FormValidation,
    FormHint, MultipleColumn, VerticalFormIcon, VerticalForm, HorizontalFormIcon, HorizontalForm, Icon},
  data() {
    return {
      user_data: {
        rember: false
      }
    }
  }
})
</script>

<style>

.title {
  line-height: 1.25rem;
}
</style>
