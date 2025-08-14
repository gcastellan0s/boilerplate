<template>
  <div class="fit">
    <q-card class="no-shadow card_style fit" bordered>
      <q-card-section class="">
        <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Persistent</div>
        <div class="text-caption" :class="$q.dark.isActive ?'dark_text':''">
          Use persistent prop to create persistent dialog.
        </div>

      </q-card-section>
      <q-card-section>
        <q-btn label="Click Me" color="primary" @click="basicDialog = true" no-caps/>
      </q-card-section>
    </q-card>
    <q-dialog
      v-model="basicDialog" persistent
    >
      <q-card style="width: 500px; max-width: 80vw;" class="q-pa-lg card_style no-shadow" bordered>
        <q-card-section>
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Use Google's location service?
          </div>
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="basicDialog=false"></q-btn>
        </q-card-section>
        <q-card-section :class="$q.dark.isActive ?'dark_text':''">
          Let Google help apps determine location. This means sending anonymous location data to Google,
          even when no apps are running.
        </q-card-section>
        <q-card-actions align="right">
          <q-btn label="Disagree" color="grey-4" class="no-shadow card_style" text-color="grey-9"
                 @click="basicDialog = false" no-caps padding="sm md"/>
          <q-btn label="I Accept" class="card_style" color="primary" @click="basicDialog = false" no-caps/>
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
export default {
  name: "PersistentDialog",
  data() {
    return {
      basicDialog: false
    }
  }
}
</script>
