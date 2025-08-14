<template>
  <div class="fit">
    <q-card class="no-shadow card_style fit" bordered>
      <q-card-section class="">
        <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Scrollable</div>
        <div class="text-caption" :class="$q.dark.isActive ?'dark_text':''">
          Use scrollable to create scrollable dialog.

        </div>
      </q-card-section>
      <q-card-section>
        <q-btn label="Click Me" color="primary" @click="basicDialog = true" no-caps/>
      </q-card-section>
    </q-card>
    <q-dialog scrollable
              v-model="basicDialog"
    >
      <q-card style="width: 500px; max-width: 80vw;" class="card_style no-shadow" bordered>
        <q-card-section>
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Select Country
          </div>
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="basicDialog=false"></q-btn>

        </q-card-section>
        <q-separator/>
        <q-card-section style="max-height: 50vh" class="scroll">
          <template v-for="country in countryList">
            <q-radio :class="$q.dark.isActive ?'dark_text':''" v-model="selectedRadio" :label="country.label" :val="country.value"/>
            <br/>
          </template>

        </q-card-section>
        <q-separator/>
        <q-card-actions align="right">
          <q-btn label="Close" color="grey-4" text-color="grey-8" @click="basicDialog = false" no-caps/>
          <q-btn label="Save" color="primary" @click="basicDialog = false" no-caps/>
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
export default {
  name: "ScrollableDialog",
  data() {
    return {
      basicDialog: false,
      selectedRadio: '',
      countryList: [
        {
          label: 'Bahamas, The',
          value: 'bahamas',
        },
        {
          label: 'Bahrain',
          value: 'bahrain',
        },
        {
          label: 'Bangladesh',
          value: 'bangladesh',
        },
        {
          label: 'Barbados',
          value: 'barbados',
        },
        {
          label: 'Belarus',
          value: 'belarus',
        },
        {
          label: 'Belgium',
          value: 'belgium',
        },
        {
          label: 'Belize',
          value: 'belize',
        },
        {
          label: 'Benin',
          value: 'benin',
        },
        {
          label: 'Bhutan',
          value: 'bhutan',
        },
        {
          label: 'Bolivia',
          value: 'bolivia',
        },
        {
          label: 'Bosnia and Herzegovina',
          value: 'bosnia',
        },
        {
          label: 'Botswana',
          value: 'botswana',
        },
        {
          label: 'Brazil',
          value: 'brazil',
        },
        {
          label: 'Brunei',
          value: 'brunei',
        },
        {
          label: 'Bulgaria',
          value: 'bulgaria',
        },
        {
          label: 'Burkina Faso',
          value: 'burkina',
        },
      ]
    }
  }
}
</script>
