<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Custom Icons
              </q-card-section>

              <q-card-section class="text-subtitle1 q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <SimpleTreeView/>
              </q-card-section>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Selection
              </q-card-section>

              <q-card-section class="text-subtitle1 remove_color q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <SelectionTreeExample/>
              </q-card-section>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Filter Example
              </q-card-section>

              <q-card-section class="text-subtitle1 remove_color q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <SearchableTreeView/>
              </q-card-section>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'color'">
                Lazy Loading Example
              </q-card-section>

              <q-card-section class="text-subtitle1 remove_color q-pt-none remove_n"
                              :class="$q.dark.isActive ? 'dark_text' : 'color'">
                <LazyLoadingTreeView/>
              </q-card-section>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import SimpleTreeView from "components/treeview/SimpleTreeVIew.vue";
import SelectionTreeExample from "components/treeview/SelectionExample.vue";
import SearchableTreeView from "components/treeview/FilterExample.vue";
import LazyLoadingTreeView from "components/treeview/LazyLoad.vue";

export default {
  name: "TreeView",
  components: {LazyLoadingTreeView, SearchableTreeView, SelectionTreeExample, SimpleTreeView}
}
</script>

<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
