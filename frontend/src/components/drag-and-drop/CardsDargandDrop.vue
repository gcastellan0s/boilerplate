<template>
  <draggable
    :list="state_data"
    item-key="title"
    class="list-group row q-col-gutter-lg"
    ghost-class="ghost"
  >
    <template #item="{ element }">
      <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
        <q-card class="card_style no-shadow fit" bordered style="cursor: move;">
          <q-card-section class="text-center">
            <q-avatar size="45px" class="q-mb-lg q-ml-none" :text-color="element.text_color"
                      :style="{'background-color':element.color}">
              <Icon :icon="element.icon"/>
            </q-avatar>
            <br/>
            <span class="text-weight-medium title q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{
                element.stats
              }}</span>
            <div class="text-weight-medium col-12 sub_title"
                 :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
              {{ element.title }}
            </div>
          </q-card-section>
        </q-card>
      </div>
    </template>
  </draggable>
</template>

<script>
import {defineComponent} from 'vue'

export default defineComponent({
  name: 'CardsDargandDrop',
  data() {
    return {
      state_data: [
        {
          title: 'Orders',
          color: this.$q.dark.isActive ? '#4e394b' : '#fde4e3',
          text_color: 'negative',
          stats: '97.8k',
          icon: 'tabler-briefcase',
        },
        {
          title: 'Review',
          color: this.$q.dark.isActive ? '#324b50' : '#e1f6e8',
          text_color: 'positive',
          stats: '3.4k',
          icon: 'tabler-message-dots',
        },
        {
          title: 'Monthly Visits',
          color: this.$q.dark.isActive ? '#324b50' : '#e1f6e8',
          text_color: 'positive',
          stats: '687,123k',
          icon: 'tabler-network',
        },
        {
          title: 'Users',
          color: this.$q.dark.isActive ? '#4e394b' : '#fde4e3',
          text_color: 'negative',
          stats: '105,652',
          icon: 'tabler-user',
        },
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
