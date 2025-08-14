<template>
  <q-card class="no-shadow card_style" bordered>
    <div class="row q-col-gutter-md">
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <q-card flat class="q-py-xl q-px-md text-center">
          <q-card-section class="text-h5 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            <q-avatar rounded size="34" class="q-mb-md" :style="{'background-color':$q.dark.isActive ? '#3a3c64' : '#e8e7fd'}" text-color="primary">
              <Icon icon="tabler:gift" />
            </q-avatar>
            <br/>
            Today's Free Courses
          </q-card-section>
          <q-card-section class="text-subtitle1 text-center" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            We offers 284 Free Online courses from top tutors and companies to help you start or advance your career
            skills. Learn online for free and fast today!
          </q-card-section>
          <q-card-actions class="q-pa-none text-center" align="center">
            <q-btn color="primary" size="15px" no-caps label="Get premium courses">
            </q-btn>
          </q-card-actions>
        </q-card>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12 q-pt-lg">
        <q-card class="no-shadow card_style q-pa-none q-my-md" bordered>
          <q-card-section class="q-pb-none">
            <q-video :ratio="16/9"
              src="https://www.youtube.com/embed/k3_tw44QsZQ?rel=0"
            />
          </q-card-section>
          <q-card-section class="text-subtitle1 color q-pb-none">
            <div class="row no-wrap">
              <div class="col text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                Your First Singing Lesson
                <br>
                <p class="text-subtitle1 q-mt-sm"> :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"In the same way as any other artistic<br> domain,
                  singing lends itself perfectly to<br> self-teaching.
                </p>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12 ">
        <q-card class="no-shadow card_style  q-my-md" bordered>
          <q-card-section class="q-pb-none">
            <q-video :ratio="16/9"
              src="https://www.youtube.com/embed/k3_tw44QsZQ?rel=0"
            />
          </q-card-section>
          <q-card-section class="text-subtitle1 color q-pb-none">
            <div class="row no-wrap">
              <div class="col text-h6 " :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                Guitar for Beginners
                <br>
                <p class="text-subtitle1  q-mt-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">The Fender Acoustic Guitar is the best choice for
                  both beginners and professionals offering a great sound.
                </p>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-card>
</template>

<script>
import girlImg from '../../../assets/illustrations/girl-app-academy.png'

export default {
  name: "AcademyFreeCourses",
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
