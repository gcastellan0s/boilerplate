<template>
  <q-card class="no-shadow fit card_style" bordered>
    <q-card-section>
      <div class="label text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Cell Slot</div>
    </q-card-section>
    <q-table
      :rows="users"
      :columns="columns" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
      row-key="name"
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
      <template v-slot:body-cell-action="props">
        <q-td :props="props">
          <q-btn icon="edit" flat dense @click="selected_row=props.row;edit_model=true"></q-btn>
          <q-btn icon="delete" class="q-ml-sm" @click="delete_model=true" flat dense></q-btn>
        </q-td>
      </template>
    </q-table>

    <q-dialog
      v-model="edit_model"
    >
      <q-card class="card_style" style="width: 560px">
        <q-card-section>
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Edit Item
            <q-btn icon="close" v-close-popup class="float-right" flat dense></q-btn>
          </div>
          <div class="text-h6 q-mt-md text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            {{ selected_row.full_name }}
          </div>
        </q-card-section>
        <q-card-section>
          <div class="row q-col-gutter-lg">
            <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
              <q-input outlined dense v-model="selected_row.full_name" label="Full Name"></q-input>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
              <q-input outlined dense v-model="selected_row.email" label="Email"></q-input>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
              <q-input outlined dense v-model="selected_row.salary" label="Salary"></q-input>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
              <q-input outlined dense v-model="selected_row.age" label="Age"></q-input>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
              <q-input outlined dense v-model="selected_row.start_date" label="Start Date"></q-input>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
              <q-select color="primary" label="Status" outlined dense map-options emit-value
                        v-model="selected_row.status"
                        :options="[{label:'Custom', value:1},{label:'Professional', value:1}]"/>
            </div>
          </div>
        </q-card-section>
        <q-card-actions align="right" class="q-mr-sm q-mb-md">
          <q-btn label="Cancel" no-caps color="negative" v-close-popup outline></q-btn>
          <q-btn label="Save" no-caps color="positive" v-close-popup></q-btn>
        </q-card-actions>
      </q-card>
    </q-dialog>
    <q-dialog
      v-model="delete_model"
    >
      <q-card class="card_style" style="width: 560px">
        <q-card-section>
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Are you sure you want to delete this item?
          </div>
        </q-card-section>
        <q-card-actions align="center" class="q-mr-sm q-mb-sm">
          <q-btn label="Cancel" no-caps color="negative" class="card_style" v-close-popup outline></q-btn>
          <q-btn label="Ok" no-caps color="positive" class="card_style" v-close-popup></q-btn>
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-card>
</template>

<script>
export default {
  name: "RowRditingTable",
  props: ['users', 'columns'],
  data() {
    return {
      selected_row: {},
      edit_model: false,
      delete_model: false
    }
  }
}
</script>
