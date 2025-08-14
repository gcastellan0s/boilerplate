<template>
  <q-card class="no-shadow fit card_style" bordered>
    <q-card-section>
      <div class="label text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">External Pagination</div>
    </q-card-section>
    <q-table
      :rows="users"
      :columns="columns" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
      row-key="name"
      v-model:pagination="pagination"
    >
      <template v-slot:body-cell-full_name="props">
        <q-td :props="props">
          <q-item dense v-close-popup>
            <q-item-section avatar>
              <q-avatar v-if="props.row.avatar && props.row.avatar!=''">
                <img :src="props.row.avatar" alt="Avatar">
              </q-avatar>
              <q-avatar v-else color="grey-2" text-color="deep-orange-4">
                      <span>{{
                          props.value.substring(0, 2)
                        }}</span>
              </q-avatar>
            </q-item-section>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : ''">{{ props.value }}</q-item-label>
              <q-item-label caption :class="$q.dark.isActive ? 'dark_text' : ''">Admin</q-item-label>

            </q-item-section>
          </q-item>
        </q-td>
      </template>
      <template v-slot:body-cell-status="props">
        <q-td :props="props">
          <q-chip dense :dark="false" color="primary" text-color="white" label="Current" v-if="props.value==1"/>
          <q-chip dense :dark="false" color="orange" text-color="white" label="Professional" v-if="props.value==2"/>
          <q-chip dense :dark="false" color="red" text-color="white" label="Rejected" v-if="props.value==3"/>
          <q-chip dense :dark="false" color="teal" text-color="white" label="Resigned" v-if="props.value==4"/>
          <q-chip dense :dark="false" color="deep-orange" text-color="white" label="Applied" v-if="props.value==5"/>
        </q-td>
      </template>
      <template v-slot:pagination="scope">


        <q-btn
          icon="chevron_left"
          color="grey-8"
          round
          dense
          flat
          :disable="scope.isFirstPage"
          @click="scope.prevPage"
        />

        <q-btn
          v-if="scope.pagesNumber > 2"
          icon="first_page"
          color="grey-8"
          round
          dense
          flat
          :disable="scope.isFirstPage"
          @click="scope.firstPage"
        />
        <q-btn
          icon="chevron_right"
          color="grey-8"
          round
          dense
          flat
          :disable="scope.isLastPage"
          @click="scope.nextPage"
        />

        <q-btn
          v-if="scope.pagesNumber > 2"
          icon="last_page"
          color="grey-8"
          round
          dense
          flat
          :disable="scope.isLastPage"
          @click="scope.lastPage"
        />
      </template>
    </q-table>
  </q-card>
</template>

<script>
import {ref} from "vue"

export default {
  name: "ExternalPaginationTable",
  props: ['users', 'columns'],
  setup() {
    const pagination = ref({
      sortBy: 'desc',
      descending: false,
      page: 2,
      rowsPerPage: 5
    })

    return {
      pagination,

    }
  },
  computed: {
    pagesNumber() {
      return Math.ceil(this.users.length / this.pagination.rowsPerPage)
    }
  }
}
</script>
