<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-breadcrumbs class="text-h6 text-weight-regular q-py-sm"
                       :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          <q-breadcrumbs-el label="Academy"/>
          <q-breadcrumbs-el label="My Courses"/>
        </q-breadcrumbs>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <AcademyMyCoursesTopMetric />
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <AcademyMyCoursesList />
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <AcademyEarnCertificate />
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <AcademyRelatedCourses />
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <AcademyFreeCourses />
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import AcademyMyCoursesTopMetric from "components/cards/Academy/AcademyMyCoursesTopMetric.vue";
import AcademyMyCoursesList from "components/cards/Academy/AcademyMyCoursesList.vue";
import AcademyEarnCertificate from "components/cards/Academy/AcademyEarnCertificate.vue";
import AcademyRelatedCourses from "components/cards/Academy/AcademyRelatedCourses.vue";
import AcademyFreeCourses from "components/cards/Academy/AcademyFreeCourses.vue";

export default defineComponent({
  name: 'MyCourses',
  components: {
    AcademyMyCoursesTopMetric,
    AcademyMyCoursesList,
    AcademyEarnCertificate,
    AcademyRelatedCourses,
    AcademyFreeCourses
  }
})
</script>

<style>
.subtitle {
  font-size: 1.375rem !important;
  font-weight: 500;
  line-height: 1.875rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
