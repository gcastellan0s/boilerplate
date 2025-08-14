<template>
  <div class="row">
    <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12" style="border-right: 1px solid #dbdade;">
      <q-card class="no-shadow bg-transparent no-border fit">
        <q-card-section class="q-pa-none">
          <q-card-section class="text-h5" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Welcome back, Felecia 👋🏻
          </q-card-section>

          <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Your progress this week is Awesome. let's keep it up and get a<br/> lot of points reward !
          </q-card-section>

          <q-card-section class="text-subtitle1 color q-pt-none">
            <div class="row">
              <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                <q-item
                >
                  <q-item-section side>
                    <q-avatar
                      size="55px"
                      rounded
                      :style="{'background-color':$q.dark.isActive ? '#3a3c64' : '#e8e7fd'}" text-color="primary"
                    >
                      <Icon
                        icon="tabler:click"/>
                    </q-avatar>
                  </q-item-section>

                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                      Hours Spent
                    </q-item-label>
                    <q-item-label class="text-h6 text-primary">
                      34h
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                <q-item
                >
                  <q-item-section side>
                    <q-avatar
                      size="55px"
                      rounded
                      :style="{'background-color':$q.dark.isActive ? '#324b50' : '#e1f6e8'}" text-color="positive"
                    >
                      <Icon icon="tabler:click"/>
                    </q-avatar>
                  </q-item-section>

                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                      Test Results
                    </q-item-label>
                    <q-item-label class="text-h6 text-info">
                      82%
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                <q-item
                >
                  <q-item-section side>
                    <q-avatar
                      size="55px"
                      rounded
                      :style="{'background-color': $q.dark.isActive ? '#42465a' : '#fde4e3'}" text-color="negative"
                    >
                      <Icon icon="tabler:click"/>
                    </q-avatar>
                  </q-item-section>

                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                      Course Completed
                    </q-item-label>
                    <q-item-label class="text-h6 text-orange">
                      14
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
            </div>
          </q-card-section>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
      <div class="row">
        <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
          <q-card class="no-shadow bg-transparent no-border fit">
            <q-card-section class="">
              <q-card-section class="text-h6 q-pb-xs" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                Time Spendings
              </q-card-section>

              <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                Weekly report
              </q-card-section>

              <q-card-section class="text-h5 q-py-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
                231<span class="" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">h</span> 14<span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">m</span>
                <q-chip dense square color="green-1" text-color="green">
                  +18.4%
                </q-chip>
              </q-card-section>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "DashboardTopMetric",
  data() {
    return {}
  }
}
</script>

<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
