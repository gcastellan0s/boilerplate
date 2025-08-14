<template>
  <q-dialog no-backdrop-dismiss
    :model-value="isUpgrade"
  >
    <q-card style="width: 900px; max-width: 80vw;" class="q-pa-lg">
      <q-card-section class="text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        <q-input
          placeholder="Search"
          class="custom-border q-pl-sm"
          borderless v-model="search"
          dense
        >
          <template v-slot:before>
            <q-icon class="q-pr-sm" color="grey-8" name="search"/>
          </template>
        </q-input>
        <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="$emit('close')"></q-btn>
      </q-card-section>

      <q-card-section class="subtitle q-py-none row" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        <template v-for="item in filterSuggestionGroups">
          <div class="col-xs-12 col-sm-12" :class="search.length==0?'col-lg-6 col-md-6':'col-lg-12 col-md-12'" v-if="item.content.length>0">
            <q-list>
              <q-item-label header>
                {{item.title}}
              </q-item-label>
              <template v-for="item2 in item.content">
                <q-item dense>
                  <q-item-section side>
                    <q-avatar
                      size="34" round
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'"
                    >
                      <Icon :icon="item2.icon" alt="Avatar"/>
                    </q-avatar>
                  </q-item-section>

                  <q-item-section>
                    <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
                      {{ item2.title }}
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </template>
            </q-list>
          </div>
        </template>

      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script>

export default {
  name: "SearchDialog",
  props: ['isUpgrade'],
  data() {
    return {
      suggestionGroups: [
        {
          title: 'Popular Searches',
          content: [
            {
              icon: 'tabler-chart-donut',
              title: 'Analytics',
              url: '/analytics',
            },
            {
              icon: 'tabler-chart-bubble',
              title: 'CRM',
              url: '/crm',
            },
            {
              icon: 'tabler-file',
              title: 'Invoice List',
              url: '/invoice_list',
            },
            {
              icon: 'tabler-users',
              title: 'User List',
              url: '/user_list',
            },
          ],
        },
        {
          title: 'Apps & Pages',
          content: [
            {
              icon: 'tabler-calendar',
              title: 'Calendar',
              url: '/calendar',
            },
            {
              icon: 'tabler-file-plus',
              title: 'Invoice Add',
              url: '/invoice_add'
            },
            {
              icon: 'tabler-currency-dollar',
              title: 'Pricing',
              url: '/pricing',
            },
            {
              icon: 'tabler-user',
              title: 'Account Settings',
              url: '/account-settings'
            },
          ],
        },
        {
          title: 'User Interface',
          content: [
            {
              icon: 'tabler-letter-a',
              title: 'Typography',
              url: '/typography',
            },
            {
              icon: 'tabler-square',
              title: 'Tabs',
              url: '/tabs',
            },
            {
              icon: 'tabler-hand-click',
              title: 'Buttons',
              url: '/buttons',
            },
            {
              icon: 'tabler-keyboard',
              title: 'Statistics',
              url: '/statistics',
            },
          ],
        },
        {
          title: 'Popular Searches',
          content: [
            {
              icon: 'tabler-list',
              title: 'Select',
              url: '/select',
            },
            {
              icon: 'tabler-calendar',
              title: 'Date & Time Picker',
              url: '/datetime-picker',
            },
            {
              icon: 'tabler-hexagon',
              title: 'Rating',
              url: '/rating',
            },
          ],
        },
      ],
      search:''
    }
  },
  computed:{
    filterSuggestionGroups(){
      let self = this;
      return this.suggestionGroups.map(group=>{
        return {
          title: group.title,
          content: group.content.filter(item=>{
            return item.title.toLowerCase().includes(self.search.toLowerCase())
          })
        }
      })
    }
  }
}
</script>

<style scoped>
.header {
  font-size: 0.6875rem;
  line-height: 0.9375rem;
}
</style>
