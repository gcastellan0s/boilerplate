<template>
  <q-tree
    :nodes="treeData"
    node-key="label"
    default-expand-all
    @lazy-load="onLazyLoad"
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
          <q-spinner-dots v-if="prop.node.loading" color="primary" size="1em"/>
        </div>
      </div>
    </template>
  </q-tree>
</template>

<script>
import {defineComponent} from 'vue'

export default defineComponent({
  name: 'LazyLoadingTreeView',

  data() {
    return {
      treeData: [
        {
          label: 'Node 1',
          icon: 'folder',
          children: [
            {
              label: 'Node 1.1',
              icon: 'folder',
              lazy: true
            },
            {
              label: 'Node 1.2',
              icon: 'folder',
              lazy: true
            }
          ]
        },
        {
          label: 'Node 2',
          icon: 'folder',
          lazy: true
        },
        {
          label: 'Lazy load empty',
          icon: 'folder',
          lazy: true
        },
        {
          label: 'Node is not expandable',
          icon: 'insert_drive_file',
          expandable: false,
          children: [
            {
              label: 'Some node',
              icon: 'insert_drive_file'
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
      return node.lazy ? 'folder' : 'insert_drive_file'
    },

    getIconColor(node) {
      if (node.lazy) {
        return 'amber'
      }
      if (!node.expandable) {
        return 'grey'
      }
      if (node.children && node.children.length) {
        return 'blue'
      }
      return 'green'
    },

    onLazyLoad({node, key, done, fail}) {
      // Add loading indicator

      // Simulate API call
      setTimeout(() => {

        if (key.indexOf('Lazy load empty') > -1) {
          done([])
          return
        }

        const label = node.label
        const newNodes = [
          {
            label: `${label}.1`,
            icon: 'insert_drive_file'
          },
          {
            label: `${label}.2`,
            icon: 'folder',
            lazy: true
          },
          {
            label: `${label}.3`,
            icon: 'folder',
            children: [
              {
                label: `${label}.3.1`,
                icon: 'folder',
                lazy: true
              },
              {
                label: `${label}.3.2`,
                icon: 'folder',
                lazy: true
              }
            ]
          }
        ]

        done(newNodes)
      }, 1000)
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
