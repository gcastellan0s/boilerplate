<template>
  <q-card class="no-shadow no-border card_style fit">
    <q-card-section class="q-pa-none">
      <q-card-section class="text-h6 text-center" :class="$q.dark.isActive ? 'dark_text' : 'color'">
        Navigational Guide
      </q-card-section>

      <q-card-section class="text-subtitle1 text-center q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'color'">
        While cards offer the capacity for various actions, user interface controls, and an overflow menu, exercise
        discretion and keep in mind that cards...
      </q-card-section>
      <q-card-actions class="q-py-lg" align="center">
        <q-btn color="primary" no-caps label="Learn More" padding="sm md" class="card_style"></q-btn>
      </q-card-actions>
    </q-card-section>
  </q-card>
</template>

<script>
export default {
  name: "NavigationCard"
}
</script>

<style scoped>

.color {
  color: rgba(47, 43, 61, 0.78)
}

</style>
