<template>
  <q-card class="no-shadow fit card_style" bordered>
    <q-card-section>
      <div class="label text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">Basic</div>
    </q-card-section>
    <q-table
      :rows="users"
      :columns="columns" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
      row-key="name"
    />
  </q-card>
</template>

<script>
export default {
  name: "BasicTable",
  props: ['users', 'columns']
}
</script>
