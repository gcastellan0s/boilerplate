<template>
  <div class="fit">
    <q-card class="no-shadow card_style fit" bordered>
      <q-card-section class="">
        <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Nesting</div>
        <div class="text-caption" :class="$q.dark.isActive ?'dark_text':''">
          Dialogs can be nested: you can open one dialog from another.
        </div>

      </q-card-section>
      <q-card-section>
        <q-btn label="Click Me" color="primary" @click="inception = true" no-caps/>
      </q-card-section>
    </q-card>

    <q-dialog v-model="inception">
      <q-card>
        <q-card-section>
          <div class="text-h6">Dialog</div>
        </q-card-section>

        <q-card-section class="q-pt-none" :class="$q.dark.isActive ?'dark_text':''">
          Biscuit fruitcake marshmallow jelly beans jujubes halvah cupcake topping. Chocolate cookie jelly-o toffee tart oat cake. Tart sugar plum gingerbread halvah muffin sweet. Cake halvah tart soufflé pudding.
        </q-card-section>

        <q-card-actions align="right" class="text-primary">
          <q-btn flat label="Open Dialog 2" no-caps @click="secondDialog = true"/>
          <q-btn flat label="Close" no-caps v-close-popup/>
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="secondDialog" persistent transition-show="scale" transition-hide="scale">
      <q-card class="bg-teal text-white" style="width: 300px">
        <q-card-section>
          <div class="text-h6" :class="$q.dark.isActive ?'dark_text':''">Persistent</div>
        </q-card-section>

        <q-card-section class="q-pt-none" :class="$q.dark.isActive ?'dark_text':''">
          Click/Tap on the backdrop.
        </q-card-section>

        <q-card-actions align="right" class="bg-white text-teal">
          <q-btn flat label="OK" v-close-popup/>
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
export default {
  name: "NestingDialog",
  data() {
    return {
      inception: false,
      secondDialog: false,
    }
  }
}
</script>
