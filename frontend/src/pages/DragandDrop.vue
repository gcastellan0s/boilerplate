<template>
  <q-page class="q-pa-lg q-mt-md">
    <CardsDargandDrop/>

    <ImagesDragAndDrop class="q-my-md"/>

    <MultipleTaskList/>

    <MultipleListUsingHandler class="q-mt-md"/>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import CardsDargandDrop from "components/drag-and-drop/CardsDargandDrop.vue";
import ImagesDragAndDrop from "components/drag-and-drop/ImagesDragAndDrop.vue";
import MultipleTaskList from "components/drag-and-drop/MultipleList.vue";
import MultipleListUsingHandler from "components/drag-and-drop/MultipleListUsingHandler.vue";

export default defineComponent({
  name: 'DragandDrop',
  components: {MultipleListUsingHandler, MultipleTaskList, ImagesDragAndDrop, CardsDargandDrop},
})
</script>


<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
