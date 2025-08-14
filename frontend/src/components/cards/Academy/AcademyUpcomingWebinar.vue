<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card class="q-pa-md card_style">
      <q-card-section class="q-pa-none">
        <div class="flex flex-center q-pt-lg" style="border-radius: 10px;background-color: #eae8fd">
          <img style="width: 130px;" :src="girlImg" alt="John's Avatar"/>
        </div>
      </q-card-section>
    </q-card>
    <q-card-section class="q-py-none">
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-weight-medium text-h6">Upcoming
              Webinar
            </div>
            <p class="text-caption q-mt-sm q-mb-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Next Generation Frontend Architecture Using Layout Engine And React Native Web.
            </p>
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pa-sm">
      <div class="row">
        <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
          <q-item class="q-pb-lg"
                  v-for="course in topCourses"
                  :key="course.title"
          >
            <q-item-section side>
              <q-avatar
                size="34" rounded
               :style="{'background-color':$q.dark.isActive ? '#3a3c64' : '#e8e7fd'}" text-color="primary"
              >
                <Icon :icon="course.avatarIcon"/>
              </q-avatar>
            </q-item-section>

            <q-item-section>
              <q-item-label class="list_title">
                17 Nov 23
              </q-item-label>
              <q-item-label caption>
                Date
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
          <q-item class="q-pb-lg"
                  v-for="course in topCourses"
                  :key="course.title"
          >
            <q-item-section side>
              <q-avatar
                size="34" rounded
                :style="{'background-color':$q.dark.isActive ? '#324b50' : '#e1f6e8'}" text-color="positive"
              >
                <Icon :icon="course.avatarIcon"/>
              </q-avatar>
            </q-item-section>

            <q-item-section>
              <q-item-label class="list_title">
                32 minutes
              </q-item-label>
              <q-item-label caption>
                Duration
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-12 q-px-md q-pb-md q-pt-none">
          <q-btn class="full-width" color="primary" no-caps label="Join the event"/>
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
import {Icon} from "@iconify/vue/dist/iconify";
import girlImg from '../../../assets/illustrations/girl-with-laptop.png'

export default {
  name: "AcademyUpcomingWebinar",
  components: {Icon},
  data() {
    return {
      girlImg,
      topCourses: [
        {
          avatarColor: 'green-1',
          avatarIcon: 'tabler:mail',
          title: 'Videography Basic Design Course',
          sub_title: '12.4k Sales',
          count: '$1,619',
          stats: '1.2k Views',
          statsColor: 'positive',
        }
      ],
    }
  }
}
</script>

<style scoped>
.list_title {
  font-size: 0.9375rem;
}

</style>
