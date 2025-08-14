<template>
  <!-- 👉 Search Banner -->
  <q-card bordered class="text-center no-shadow search-header card_style" :class="customClass">
    <q-card-section class="flex row items-center justify-center q-pa-xl"
                    :style="'background: url(' + AppSearchHeaderBg + '); background-size: cover;'">
      <div class="text-h5 col-12 font-weight-medium">{{ title }}</div>
      <div class="col-12 text-center q-py-md items-center justify-center">
        <!-- 👉 Search Input -->
        <q-input
          v-bind="$attrs"
          placeholder="Search a question..."
          class="" dense
          outlined text-color="grey-8"
        >
          <template v-slot:before>
            <Icon name="tabler:search"/>
          </template>
        </q-input>
      </div>

      <p class="subtitle" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ subtitle }}</p>
    </q-card-section>
  </q-card>
</template>

<script>
import AppSearchHeaderBg from '../../../assets/pages/app-search-header-bg.png'

export default {
  props: {
    title: String,
    subtitle: String,
    customClass: String,
  },
  data() {
    return {
      AppSearchHeaderBg
    }
  }
}
</script>

<style scoped>

.subtitle {
  font-size: 0.9375rem;
  font-weight: 400;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}
</style>
