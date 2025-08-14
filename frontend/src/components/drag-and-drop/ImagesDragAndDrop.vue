<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="q-pt-xs">
      <q-card-section class="q-pa-none">
        <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
          Images
        </q-card-section>

        <q-card-section class="text-subtitle1 q-pt-none remove_n"
                        :class="$q.dark.isActive ? 'dark_text' : 'color'">
          <draggable
            :list="images"
            group="people"
            item-key="title"
            class="list-group q-gutter-sm"
            ghost-class="ghost"
          >
            <template #item="{ element }">
              <q-avatar
                size="40px"
                class="overlapping" style="cursor: move;"
              >
                <img :src="element" alt="Avatar">
              </q-avatar>
            </template>
          </draggable>
        </q-card-section>
        <q-card-section class="text-subtitle1 q-pt-none remove_n"
                        :class="$q.dark.isActive ? 'dark_text' : 'color'">
          <draggable
            :list="images2"
            item-key="title"
            group="people"
            class="list-group q-gutter-sm"
            ghost-class="ghost"
          >
            <template #item="{ element }">
              <q-avatar
                size="40px" style="cursor: move;"
                class="overlapping"
              >
                <img :src="element" alt="Avatar">
              </q-avatar>
            </template>
          </draggable>
        </q-card-section>
      </q-card-section>
    </q-card-section>

  </q-card>
</template>

<script>
import {defineComponent} from 'vue'

export default defineComponent({
  name: 'ImagesDragAndDrop',
  data() {
    return {
      images: [
        'https://cdn.quasar.dev/img/avatar1.jpg',
        'https://cdn.quasar.dev/img/avatar2.jpg',
        'https://cdn.quasar.dev/img/avatar3.jpg',
        'https://cdn.quasar.dev/img/avatar4.jpg',
      ],
      images2: [
        'https://cdn.quasar.dev/img/avatar5.jpg',
        'https://cdn.quasar.dev/img/avatar6.jpg',
      ]
    }
  },
})
</script>


<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
