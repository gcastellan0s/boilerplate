<template>
  <q-card class="no-shadow fit card_style" bordered>
    <q-card-section>
      <div class="label text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Fixed Header</div>
    </q-card-section>
    <q-table
      :rows="users" selection="multiple" class="my-sticky-header-table"
      v-model:selected="selected"
      :columns="columns" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
      row-key="id"
    >
      <template v-slot:body-cell-full_name="props">
        <q-td :props="props">
          <q-item dense v-close-popup>
            <q-item-section avatar>
              <q-avatar v-if="props.row.avatar && props.row.avatar!=''">
                <img :src="props.row.avatar" alt="">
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
    </q-table>
  </q-card>
</template>

<script>
export default {
  name: "FixedHeaderTable",
  props: ['users', 'columns'],
  data() {
    return {
      selected: []
    }
  }
}
</script>
