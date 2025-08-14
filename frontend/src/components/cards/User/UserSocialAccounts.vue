<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-weight-medium title">Social Accounts
            </div>
          </q-item-label>
          <q-item-label>
            <div class="text-grey-6  col-12 sub_title">Display content from social accounts on your site</div>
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
              <div v-if="acc.connected" class="text-primary text-caption">{{ acc.username }}</div>
              <div v-else :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-caption">Not connected</div>
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <q-btn flat dense class="bg-red-2 text-red-5" v-if="acc.connected">
              <q-avatar size="30px">
                <Icon icon="tabler:trash"/>
              </q-avatar>
            </q-btn>
            <q-btn flat dense class="bg-grey-3 text-grey-6" v-else>
              <q-avatar size="30px">
                <Icon icon="tabler:link"/>
              </q-avatar>
            </q-btn>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
  </q-card>
</template>

<script>
import {ref} from "vue";
import behance from '../../../assets/icons/brands/behance.png'
import dribbble from '../../../assets/icons/brands/dribbble.png'
import facebook from '../../../assets/icons/brands/facebook.png'
import linkedin from '../../../assets/icons/brands/linkedin.png'
import twitter from '../../../assets/icons/brands/twitter.png'

export default {
  name: "UserSocialAccounts",
  data() {
    return {
      userAccounts: ref([
        {
          img: facebook,
          title: 'Facebook',
          connected: false,
        },
        {
          img: twitter,
          title: 'Twitter',
          link: 'https://twitter.com/theme_selection',
          username: '@Theme_Selection',
          connected: true,
        },
        {
          img: linkedin,
          title: 'Linkedin',
          link: 'https://www.linkedin.com/company/pixinvent',
          username: '@Pixinvent',
          connected: true,
        },
        {
          img: dribbble,
          title: 'Dribbble',
          connected: false,
        },
        {
          img: behance,
          title: 'Behance',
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
