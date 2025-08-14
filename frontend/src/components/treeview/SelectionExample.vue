<template>
  <q-tree
    :nodes="treeData"
    node-key="label"
    default-expand-all class="remove_color"
    tick-strategy="leaf"
    v-model:selected="selected"
    v-model:ticked="ticked"
    v-model:expanded="expanded"
  >
    <template v-slot:default-header="prop">
      <div class="row items-center">
        <q-icon
          :name="getIconForNode(prop.node)"
          size="xs"
          class="q-mr-sm"
          :color="getIconColor(prop.node)"
        />
        <div  :class="$q.dark.isActive ? 'dark_text' : 'color'">{{ prop.node.label }}</div>
      </div>
    </template>
  </q-tree>
</template>

<script>
import {defineComponent} from 'vue'

export default defineComponent({
  name: 'SelectionTreeExample',

  data() {
    return {
      selected: null,
      ticked: [],
      expanded: [],
      treeData: [
        {
          label: 'css',
          icon: 'style',
          children: []
        },
        {
          label: 'img',
          icon: 'folder',
          children: [
            {
              label: 'bg.jpg',
              icon: 'image',
              iconColor: 'green'
            },
            {
              label: 'logo.png',
              icon: 'image',
              iconColor: 'green'
            },
            {
              label: 'avatar.png',
              icon: 'image',
              iconColor: 'green'
            }
          ]
        },
        {
          label: 'js',
          icon: 'folder',
          children: [
            {
              label: 'jquery.js',
              icon: 'code',
              iconColor: 'orange'
            },
            {
              label: 'app.js',
              icon: 'code',
              iconColor: 'orange'
            }
          ]
        },
        {
          label: 'index.html',
          icon: 'html',
          iconColor: 'red'
        },
        {
          label: 'page-one.html',
          icon: 'html',
          iconColor: 'red'
        },
        {
          label: 'page-two.html',
          icon: 'html',
          iconColor: 'red'
        }
      ]
    }
  },

  methods: {
    getIconForNode(node) {
      if (node.icon) {
        return node.icon
      }
      // Default icons based on file type
      if (node.label.endsWith('.html')) return 'code'
      if (node.label.endsWith('.js')) return 'javascript'
      if (node.label.endsWith('.css')) return 'style'
      if (node.label.endsWith('.jpg') || node.label.endsWith('.png')) return 'image'
      return 'folder'
    },

    getIconColor(node) {
      if (node.iconColor) {
        return node.iconColor
      }
      // Default colors based on file type
      if (node.label.endsWith('.html')) return 'red'
      if (node.label.endsWith('.js')) return 'orange'
      if (node.label.endsWith('.css')) return 'blue'
      if (node.label.endsWith('.jpg') || node.label.endsWith('.png')) return 'green'
      return 'grey'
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
<style>

.q-checkbox__svg{
  color: white !important;
}
</style>
