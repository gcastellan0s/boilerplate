<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="text-h5 color q-mb-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic Cards</div>
    <CardBasic/>
    <div class="text-h5 color q-my-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Navigation Cards</div>

    <NavidationCards />
    <div class="text-h5 color q-my-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Solid Cards</div>

    <SolidCards/>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import CardBasic from "components/cards/CardBasic.vue";
import NavidationCards from "components/cards/NavigationCards.vue";
import SolidCards from "components/cards/SolidCards.vue";

export default defineComponent({
  name: 'BasicCard',
  components: {
    SolidCards,
    NavidationCards,
    CardBasic
  }
})
</script>

<style>


.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
