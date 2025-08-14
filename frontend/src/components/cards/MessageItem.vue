<template>
  <q-item class="q-pa-sm q-ma-sm text-grey-8" :class="active?'msg-background text-white':''"
          style="border-radius: 10px">
    <q-item-section avatar>
      <q-avatar v-if="avatar && avatar!=''">
        <img :src="avatar" alt="">
      </q-avatar>
      <q-avatar v-else color="grey-2" text-color="deep-orange-4">
        {{name.substring(0,2)}}
      </q-avatar>
    </q-item-section>

    <q-item-section>
      <q-item-label lines="1" class="text-h6"
                    :class="active?'text-white':($q.dark.isActive ?'dark_text':'text-grey-8')">{{ name }}
      </q-item-label>
      <q-item-label caption class="ellipsis" :class="active?'text-white':''" lines="2">
        {{ about }}
      </q-item-label>
    </q-item-section>
    <q-item-section side v-if="day">
      {{day}}
    </q-item-section>
  </q-item>
</template>

<script>
import {defineComponent} from 'vue';

export default defineComponent({
  name: "MessageItem",
  props: ['avatar', 'name', 'about', 'active', 'day']
})
</script>

<style>

.msg-background {
  background: #e43371;
}
</style>
