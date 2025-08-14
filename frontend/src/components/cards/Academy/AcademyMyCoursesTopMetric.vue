<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <div class="row">
      <div class="col-lg-6 col-md-6 offset-lg-3 offset-md-3 col-sm-12 col-xs-12">
        <q-card class="no-shadow no-border card_style fit q-pb-sm">
          <q-card-section class="q-pa-none text-center">
            <q-card-section class="text-h5 text-weight-medium q-pt-xl" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Education, talents, and career <br>
              opportunities. <span class="text-primary">All in one place.</span>
            </q-card-section>

            <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Grow your skill with the most reliable online courses and certifications in <br/>marketing, information
              technology, programming, and data science.
            </q-card-section>

            <q-card-section class="text-subtitle1 q-px-xl q-mx-lg color q-pt-none">
              <q-input outlined dense label="Find your course">
                <template v-slot:after>
                  <q-btn icon="search" class="text-white" color="primary" />
                </template>
              </q-input>
            </q-card-section>
          </q-card-section>
        </q-card>
      </div>
      <div class="img_style">
        <img style="width: 200px" :src="cornerImg" alt="John's Avatar"/>
      </div>
      <div class="img_style_bulb">
        <img style="width: 100px" :src="bulbImg" alt="John's Avatar"/>
      </div>
    </div>
  </q-card>
</template>

<script>
import cornerImg from '../../../assets/illustrations/pencil-rocket.png'
import bulbImg from '../../../assets/illustrations/bulb-light.png'

export default {
  name: "AcademyMyCoursesTopMetric",
  components: {cornerImg, bulbImg},
  data() {
    return {
      cornerImg,
      bulbImg
    }
  }
}
</script>

<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}

.img_style {
  position: absolute;
  right: 0px;
  bottom: -7px;
}

.img_style_bulb {
  position: absolute;
  top: 30px;
  left: 30px;
}
</style>
