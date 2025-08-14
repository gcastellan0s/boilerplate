<template>
  <div class="q-pa-md">
    <q-input
      ref="filterRef"
      v-model="filter" outlined dense
      label="Search - only filters labels that have also '(*)'"
      class="q-mb-md"
    >
      <template v-slot:append>
        <q-icon
          v-if="filter !== ''"
          name="clear"
          class="cursor-pointer"
          @click="resetFilter"
        />
      </template>
    </q-input>

    <q-tree
      :nodes="treeData"
      node-key="label"
      :filter="filter"
      :filter-method="myFilterMethod"
      v-model:expanded="expanded"
      default-expand-all
    >
      <template v-slot:default-header="prop">
        <div class="row items-center">
          <q-icon
            :name="getIconForNode(prop.node)"
            size="xs"
            class="q-mr-sm"
            :color="getIconColor(prop.node)"
          />
          <div :class="$q.dark.isActive ? 'dark_text' : 'color'">
            {{ prop.node.label }}
          </div>
        </div>
      </template>
    </q-tree>
  </div>
</template>

<script>
import {defineComponent} from 'vue'

export default defineComponent({
  name: 'SearchableTreeView',

  data() {
    return {
      filter: 'de',
      filterRef: null,
      expanded: ['Good service (disabled node) (*)'],
      treeData: [
        {
          label: 'Satisfied customers',
          icon: 'sentiment_satisfied',
          children: [
            {
              label: 'Good food',
              icon: 'restaurant',
              children: [
                {
                  label: 'Quality ingredients',
                  icon: 'eco'
                },
                {
                  label: 'Good recipe',
                  icon: 'menu_book'
                }
              ]
            },
            {
              label: 'Good service (disabled node) (*)',
              icon: 'room_service',
              disabled: true,
              children: [
                {
                  label: 'Prompt attention',
                  icon: 'access_time'
                },
                {
                  label: 'Professional waiter',
                  icon: 'person'
                }
              ]
            },
            {
              label: 'Pleasant surroundings',
              icon: 'weekend',
              children: [
                {
                  label: 'Happy atmosphere (*)',
                  icon: 'mood'
                },
                {
                  label: 'Good table presentation',
                  icon: 'table_restaurant'
                },
                {
                  label: 'Pleasing decor (*)',
                  icon: 'format_paint'
                }
              ]
            }
          ]
        }
      ]
    }
  },

  methods: {
    getIconForNode(node) {
      if (node.icon) {
        return node.icon
      }
      return 'folder'
    },

    getIconColor(node) {
      if (node.disabled) {
        return 'grey'
      }
      if (node.label.includes('(*)')) {
        return 'primary'
      }
      return 'secondary'
    },

    myFilterMethod(node, filter) {
      const filt = filter.toLowerCase()
      return node.label &&
        node.label.toLowerCase().indexOf(filt) > -1 &&
        node.label.toLowerCase().indexOf('(*)') > -1
    },

    resetFilter() {
      this.filter = ''
      this.$refs.filterRef.focus()
    }
  }
})
</script>

<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78);
}

.dark_text {
  color: #fff;
}

:deep(.q-tree__node--selected) {
  background: rgba(var(--q-primary), 0.15);
}

:deep(.q-tree__node-header:hover) {
  background: rgba(0, 0, 0, 0.03);
}

:deep(.q-tree__node--parent > .q-tree__node-header) {
  padding: 4px;
}

:deep(.q-tree__node--child > .q-tree__node-header) {
  padding: 2px 4px;
}

:deep(.q-tree__arrow) {
  font-size: 1.2em;
}
</style>
