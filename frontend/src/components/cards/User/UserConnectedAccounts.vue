<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-weight-medium title">Connected Accounts</div>
          </q-item-label>
          <q-item-label>
            <div class="text-grey-6  col-12 sub_title">Display content from your connected accounts on your site</div>
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pa-sm">
      <q-list class="card-list">
        <q-item
          v-for="acc in userAccounts"
          :key="acc.title"
        >
          <q-item-section side>
            <q-avatar
              size="24"
            >
              <img :src="acc.img" alt="Avatar"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label class="list_title" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
              {{ acc.title }}
              <div class="text-caption" :class="$q.dark.isActive ?'dark_text':'text-grey-6'">{{ acc.text }}</div>
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <q-toggle size="36px" v-model="acc.connected" />
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
  </q-card>
</template>

<script>
import {ref} from "vue";
import asana from '../../../assets/icons/brands/asana.png'
import github from '../../../assets/icons/brands/github.png'
import google from '../../../assets/icons/brands/google.png'
import mailchimp from '../../../assets/icons/brands/mailchimp.png'
import slack from '../../../assets/icons/brands/slack.png'

export default {
  name: "UserConnectedAccounts",
  data() {
    return {
      userAccounts: ref([
        {
          img: google,
          title: 'Google',
          text: 'Calendar and contacts',
          connected: true,
        },
        {
          img: slack,
          title: 'Slack',
          text: 'Communication',
          connected: false,
        },
        {
          img: github,
          title: 'Github',
          text: 'Manage your Git repositories',
          connected: true,
        },
        {
          img: mailchimp,
          title: 'Mailchimp',
          text: 'Email marketing service',
          connected: false,
        },
        {
          img: asana,
          title: 'Asana',
          text: 'Communication',
          connected: false,
        },
      ])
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
