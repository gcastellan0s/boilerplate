<template>
  <q-card class="no-shadow fit card_style" bordered>
    <q-card-section>
      <div class="label text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Expandable Rows</div>
    </q-card-section>
    <q-table
      :rows="users"
      :columns="columns" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
      row-key="id"
    >
      <template v-slot:header="props">
        <q-tr :props="props">
          <q-th auto-width/>
          <q-th
            v-for="col in props.cols"
            :key="col.name"
            :props="props"
          >
            {{ col.label }}
          </q-th>
        </q-tr>
      </template>
      <template v-slot:body="props">
        <q-tr :props="props">
          <q-td auto-width>
            <q-btn size="sm" color="accent" round flat dense @click="props.expand = !props.expand"
                   :icon="props.expand ? 'remove' : 'add'"/>
          </q-td>
          <q-td key="full_name" :props="props">
            <q-item dense v-close-popup>
              <q-item-section avatar>
                <q-avatar v-if="props.row.avatar && props.row.avatar!=''">
                  <img :src="props.row.avatar" alt="">
                </q-avatar>
                <q-avatar v-else color="grey-2" text-color="deep-orange-4">
                      <span>{{
                          props.row.full_name.substring(0, 2)
                        }}</span>
                </q-avatar>
              </q-item-section>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : ''">{{ props.row.full_name }}</q-item-label>
                <q-item-label caption :class="$q.dark.isActive ? 'dark_text' : ''">Admin</q-item-label>

              </q-item-section>
            </q-item>
          </q-td>
          <q-td key="email" :props="props">
            {{ props.row.email }}
          </q-td>
          <q-td key="start_date" :props="props">
            {{ props.row.start_date }}
          </q-td>
          <q-td key="salary" :props="props">
            {{ props.row.salary }}
          </q-td>
          <q-td key="age" :props="props">
            {{ props.row.age }}
          </q-td>
          <q-td key="status" :props="props">
            <q-chip dense :dark="false" color="primary" text-color="white" label="Current" v-if="props.row.status==1"/>
            <q-chip dense :dark="false" color="orange" text-color="white" label="Professional" v-if="props.row.status==2"/>
            <q-chip dense :dark="false" color="red" text-color="white" label="Rejected" v-if="props.row.status==3"/>
            <q-chip dense :dark="false" color="teal" text-color="white" label="Resigned" v-if="props.row.status==4"/>
            <q-chip dense :dark="false" color="deep-orange" text-color="white" label="Applied" v-if="props.row.status==5"/>
          </q-td>
        </q-tr>
        <q-tr v-show="props.expand" :props="props">
          <q-td colspan="100%">
            <div class="text-left text-body1">City: {{ props.row.city }}
            </div>
            <div class="text-left text-body1">Experience: {{ props.row.experience }}</div>
            <div class="text-left text-body1">Post: {{ props.row.post }}</div>
          </q-td>
        </q-tr>
      </template>
    </q-table>
  </q-card>
</template>

<script>
export default {
  name: "ExpandableRowsTable",
  props: ['users', 'columns'],
  data() {
    return {
      selected: []
    }
  }
}
</script>
