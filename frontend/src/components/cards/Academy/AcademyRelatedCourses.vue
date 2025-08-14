<template>
  <div class="row q-col-gutter-lg">
    <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style fit" style="background-color: #fce5e6" bordered>
        <q-card-section horizontal>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6 text-red-5">
                Best Rated Courses
              </q-card-section>
              <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                Enroll now in the most popular and best rated courses.
              </q-card-section>
              <q-card-actions class="q-pa-none q-pt-lg" align="left">
                <q-btn size="15px" class="text-white bg-red" flat no-caps label="View Courses">
                </q-btn>
              </q-card-actions>
            </q-card-section>
          </q-card-section>

          <q-card-section class="col-5 flex flex-center">
            <img width="200"
                 class="q-mr-lg"
                 :src="girlImg"
                 alt="Image Not Found"
            />
          </q-card-section>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script>
import girlImg from '../../../assets/illustrations/girl-app-academy.png'

export default {
  name: "AcademyRelatedCourses",
  data() {
    return {
      girlImg
    }
  }
}
</script>

<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}

</style>
