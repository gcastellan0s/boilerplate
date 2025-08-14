<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section class="q-pb-none">
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-weight-medium title">Top
              Courses
            </div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense class="text-grey-6" icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pa-sm">
      <q-list class="card-list">
        <q-item class="q-pb-lg"
                v-for="course in topCourses"
                :key="course.title"
        >
          <q-item-section side>
            <q-avatar
              size="34" rounded
              :style="{'background-color':course.color}" :text-color="course.text_color"
            >
              <Icon :icon="course.avatarIcon"/>
            </q-avatar>
          </q-item-section>

          <q-item-section>
            <q-item-label :class="this.$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              {{ course.title }}
            </q-item-label>
          </q-item-section>

          <q-item-section side>
            <q-chip :dark="$q.dark.isActive" square
                    :style="{'background-color':this.$q.dark.isActive ? '#3a3c64' : '#e8e7fd'}" text-color="primary"
                    style="background-color: #f3f3f3;color: #737270;">{{ course.stats }}
            </q-chip>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card-section>
  </q-card>
</template>

<script>
import {Icon} from "@iconify/vue/dist/iconify";

export default {
  name: "AcademyTopCourses",
  components: {Icon},
  computed: {
    topCourses() {
      return [
        {
          "color": this.$q.dark.isActive ? "#324b50" : "#e1f6e8",
          "text_color": "positive",
          avatarIcon: 'tabler:mail',
          title: 'Videography Basic Design Course',
          sub_title: '12.4k Sales',
          count: '$1,619',
          stats: '1.2k Views',
          statsColor: 'positive',
        },
        {
          "text_color": "info",
          "color": this.$q.dark.isActive ? "#314d63" : "#e1f8fc",
          avatarIcon: 'tabler:link',
          title: 'Basic Front-end Development Course',
          sub_title: 'Sales, Affiliation',
          count: '$3,571',
          stats: '874 Views',
          statsColor: 'positive',
        },
        {
          "text_color": "info",
          "color": this.$q.dark.isActive ? "#314d63" : "#e1f8fc",
          avatarIcon: 'tabler:click',
          title: 'Basic Fundamentals of Photography',
          sub_title: 'ADVT, Marketing',
          count: '$430',
          stats: '3.7k Views',
          statsColor: 'positive',
        },
        {
          "text_color": "negative",
          "color": this.$q.dark.isActive ? "#4e394b" : "#fde4e3",
          avatarIcon: 'tabler:click',
          title: 'Advance Dribble Base Visual Design',
          sub_title: 'ADVT, Marketing',
          count: '$430',
          stats: '2.5k Views',
          statsColor: 'positive',
        },
        {

          "color": this.$q.dark.isActive ? "#51454a" : "#ffefe2",
          "text_color": "warning",
          avatarIcon: 'tabler:click',
          title: 'Your First Singing Lesson',
          sub_title: 'ADVT, Marketing',
          count: '$430',
          stats: '948 Views',
          statsColor: 'positive',
        }
      ]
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
