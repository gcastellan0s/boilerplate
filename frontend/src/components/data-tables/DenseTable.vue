<template>
  <q-card class="no-shadow fit card_style" bordered>
    <q-card-section>
      <div class="label text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Dense</div>
    </q-card-section>
    <q-table
      :rows="users" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
      :columns="columns"
      row-key="name" dense
    />
  </q-card>
</template>

<script>
export default {
  name: "DenseTable",
  props: ['users', 'columns']
}
</script>
