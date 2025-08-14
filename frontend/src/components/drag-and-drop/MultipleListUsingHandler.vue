<template>
  <q-card class="no-shadow card_style fit" bordered>
    <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
      Multiple List Using Handler
    </q-card-section>
    <q-card-section class="text-subtitle1 q-pt-none remove_n"
                    :class="$q.dark.isActive ? 'dark_text' : 'color'">
      <div class="row">
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <draggable
            :list="pendingTasks"
            group="list"
            item-key="text"
            class="list-group q-gutter-sm"
            handle=".handle"
            ghost-class="ghost"
          >
            <template #item="{ element }">
              <q-item>
                <q-item-section side>
                  <q-icon name="drag_indicator" class="drag_handle handle" style="cursor: move;"></q-icon>
                </q-item-section>
                <q-item-section :class="$q.dark.isActive ? 'dark_text' : 'color'">
                  {{ element.text }}
                </q-item-section>
                <q-item-section side>
                  <q-avatar
                    size="40px"
                    class="overlapping"
                  >
                    <img :src="element.avatar" alt="Avatar">
                  </q-avatar>
                </q-item-section>
              </q-item>
            </template>
          </draggable>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <draggable
            :list="completedTasks"
            group="list"
            item-key="text"
            handle=".handle"
            class="list-group q-gutter-sm"
            ghost-class="ghost"
          >
            <template #item="{ element }">
              <q-item>
                <q-item-section side>
                  <q-icon name="drag_indicator" class="drag_handle handle" style="cursor: move;"/>
                </q-item-section>
                <q-item-section :class="$q.dark.isActive ? 'dark_text' : 'color'">
                  {{ element.text }}
                </q-item-section>
                <q-item-section side>
                  <q-avatar
                    size="40px"
                    class="overlapping"
                  >
                    <img :src="element.avatar" alt="Avatar">
                  </q-avatar>
                </q-item-section>
              </q-item>
            </template>
          </draggable>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
import {defineComponent} from 'vue'

export default defineComponent({
  name: 'MultipleListUsingHandler',

  data() {
    return {
      pendingTasks: [
        {text: 'Buy products.', avatar: 'https://cdn.quasar.dev/img/avatar1.jpg'},
        {text: 'Reply to emails.', avatar: 'https://cdn.quasar.dev/img/avatar2.jpg'},
        {text: 'Write blog post.', avatar: 'https://cdn.quasar.dev/img/avatar3.jpg'},
        {text: 'Update packages.', avatar: 'https://cdn.quasar.dev/img/avatar4.jpg'},
        {text: 'New blog layout.', avatar: 'https://cdn.quasar.dev/img/avatar5.jpg'}
      ],
      completedTasks: [
        {text: 'Fix validation bugs and commit.', avatar: 'https://cdn.quasar.dev/img/avatar2.jpg'},
        {text: 'New icons set for an iOS app.', avatar: 'https://cdn.quasar.dev/img/avatar1.jpg'},
        {text: 'Help Web developers with HTML integration.', avatar: 'https://cdn.quasar.dev/img/avatar3.jpg'},
        {text: 'Buy antivirus.', avatar: 'https://cdn.quasar.dev/img/avatar4.jpg'},
        {text: 'Answer support tickets.', avatar: 'https://cdn.quasar.dev/img/avatar5.jpg'}
      ]
    }
  }
})
</script>


<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
