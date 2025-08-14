<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <AcademyDashboardTopMetric />
      </div>
      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
        <AcademyTopicInterested />
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <AcademyPopularInstructors />
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <AcademyTopCourses />
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <AcademyUpcomingWebinar />
      </div>
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <AcademyAssignmentProgress />
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <AcademyCourseTable />
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import AcademyDashboardTopMetric from "components/cards/Academy/AcademyDashboardTopMetric.vue";
import AcademyPopularInstructors from "components/cards/Academy/AcademyPopularInstructors.vue";
import AcademyTopicInterested from "components/cards/Academy/AcademyTopicInterested.vue";
import AcademyTopCourses from "components/cards/Academy/AcademyTopCourses.vue";
import AcademyAssignmentProgress from "components/cards/Academy/AcademyAssignmentProgress.vue";
import AcademyCourseTable from "components/cards/Academy/AcademyCourseTable.vue";
import AcademyUpcomingWebinar from "components/cards/Academy/AcademyUpcomingWebinar.vue";

export default defineComponent({
  name: 'AcademyDashboard',
  components: {
    AcademyDashboardTopMetric,
    AcademyPopularInstructors,
    AcademyTopicInterested,
    AcademyTopCourses,
    AcademyAssignmentProgress,
    AcademyCourseTable,
    AcademyUpcomingWebinar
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
