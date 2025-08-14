<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-weight-medium title">{{ title }}
            </div>
          </q-item-label>
          <q-item-label>
            <div class="text-grey-6  col-12 sub_title">{{ subtitle }}</div>
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pt-none q-pb-lg q-px-lg">
      <q-list bordered separator class="rounded-borders">
        <q-item>
          <q-item-section>
            <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="list_title">
              TYPE
            </q-item-label>
          </q-item-section>

          <q-item-section side class="q-mr-lg">
            <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="list_title">
              EMAIL
            </q-item-label>
          </q-item-section>

          <q-item-section side class="q-mr-xl">
            <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="list_title">
              BROWSER
            </q-item-label>
          </q-item-section>

          <q-item-section side class="q-mr-lg">
            <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="list_title">
              APP
            </q-item-label>
          </q-item-section>
        </q-item>
        <q-item
          v-for="acc in userAccounts"
          :key="acc.title"
        >

          <q-item-section>
            <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="list_title">
              {{ acc.type }}
            </q-item-label>
          </q-item-section>

          <q-item-section side class="q-mr-xl">
            <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="list_title">
              <q-checkbox v-model="acc.email"/>
            </q-item-label>
          </q-item-section>

          <q-item-section side class="q-mr-xl">
            <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="list_title">
              <q-checkbox v-model="acc.browser"/>
            </q-item-label>
          </q-item-section>

          <q-item-section side class="q-mr-md">
            <q-item-label :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="list_title">
              <q-checkbox v-model="acc.app"/>
            </q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
    <q-card-actions class="q-px-lg q-pt-none q-pb-lg" align="left">
      <q-btn color="primary" no-caps class="q-mr-sm" padding="8px 14px" label="Save Changes">
      </q-btn>
      <q-btn flat class="bg-grey-3 text-grey-8" padding="8px 14px" no-caps label="Discard">
      </q-btn>
    </q-card-actions>
  </q-card>
</template>

<script>
import {ref} from "vue";

export default {
  name: "UserNotifications",
  data() {
    return {
      userAccounts: ref([
        {
          type: 'New for you',
          email: true,
          browser: false,
          app: false,
        },
        {
          type: 'Account activity',
          email: false,
          browser: true,
          app: true,
        },
        {
          type: 'A new browser used to sign in',
          email: true,
          browser: true,
          app: true,
        },
        {
          type: 'A new device is linked',
          email: false,
          browser: true,
          app: false,
        },
      ])
    }
  },
  props: {
    title: {
      title: String,
      default: 'Notifications'
    } ,
    subtitle: {
      subtitle: String,
      default: 'You will receive notification for the below selected items.'
    }
  }
}
</script>

<style scoped>
.list_title {
  font-size: 0.9375rem;
}

.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}

.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}
</style>
