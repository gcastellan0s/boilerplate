<template>
  <div class="fit">
    <q-card class="no-shadow card_style fit" bordered>
      <q-card-section class="">
        <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
        <div class="text-caption" :class="$q.dark.isActive ?'dark_text':''">
          A dialog contains two slots, one for its activator and one for its content (default). Good for Privacy
          Policies.
        </div>
      </q-card-section>
      <q-card-section>
        <q-btn label="Click Me" color="primary" @click="basicDialog = true" no-caps/>
      </q-card-section>
    </q-card>
    <q-dialog
      v-model="basicDialog"
    >
      <q-card style="width: 500px; max-width: 80vw;" class="q-pa-lg card_style no-shadow" bordered>
        <q-card-section>
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Privacy Policy
          </div>
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="basicDialog=false"></q-btn>
        </q-card-section>
        <q-card-section :class="$q.dark.isActive ?'dark_text':''">
          Bear claw pastry cotton candy jelly toffee. Pudding chocolate cake shortbread bonbon biscuit sweet. Lemon
          drops cupcake muffin brownie fruitcake. Pastry pastry tootsie roll jujubes chocolate cake gummi bears muffin
          pudding caramels. Jujubes lollipop gummies croissant shortbread. Cupcake dessert marzipan topping gingerbread
          apple pie chupa chups powder. Cake croissant halvah candy canes gummies.
        </q-card-section>
        <q-card-actions align="right">
          <q-btn label="I Accept" color="primary" @click="basicDialog = false" no-caps/>
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
export default {
  name: "BasicDialog",
  data() {
    return {
      basicDialog: false
    }
  }
}
</script>
