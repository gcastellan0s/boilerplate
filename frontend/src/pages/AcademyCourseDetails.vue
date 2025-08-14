<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-sm">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-breadcrumbs class="text-h6 text-weight-regular q-py-sm"
                       :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          <q-breadcrumbs-el label="Academy"/>
          <q-breadcrumbs-el label="Course Details"/>
        </q-breadcrumbs>
      </div>
      <q-card flat class="no-shadow no-border card_style">
        <div class="row">
          <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
            <q-card-section class="q-pb-sm q-px-lg q-pt-lg text-weight-medium title"
                            :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              <div class="row">
                <div class="col-lg-9 col-md-9 col-sm-12 col-xs-12">
                  <div class="col-12">UI/UX Basic Fundamentals</div>
                  <div class="col-12 text-subtitle1">Prof. Devonne Wallbridge</div>
                </div>
                <div class="col-lg-3 col-md-3 col-sm-12 col-xs-12">
                  <q-icon name="bookmarks" class="float-right q-mt-md"/>
                  <q-icon name="share" class="q-mr-md q-mt-md float-right"/>
                  <q-chip class="q-pa-sm q-mr-md q-mt-md float-right" dense square color="red-1"
                          text-color="red-5">
                    UI/UX
                  </q-chip>
                </div>
              </div>
            </q-card-section>
            <q-card-section class="q-pt-none">
              <q-card flat class=" card_style" bordered>
                <div class="q-pa-sm">
                  <q-video
                    :ratio="16/9"
                    src="https://www.youtube.com/embed/k3_tw44QsZQ?rel=0"
                  />
                </div>

                <div class="q-px-lg">
                  <q-card-section class="text-h6 q-pb-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    About this course
                  </q-card-section>

                  <q-card-section class="text-subtitle1 q-pt-none"
                                  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    Learn web design in 1 hour with 25+ simple-to-use rules and guidelines — tons of amazing web design
                    resources included!
                  </q-card-section>
                  <q-separator class="q-mx-sm"/>
                  <q-card-section class="text-h6 q-pb-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    By the numbers
                  </q-card-section>
                  <q-card-section class="color q-pt-none">
                    <div class="row text-subtitle1">
                      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                        <q-avatar flat size="40px" rounded text-color="primary">
                          <q-icon name="check"/>
                        </q-avatar>
                        <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Skill level: All Levels</span>
                      </div>
                      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
                        <q-avatar flat size="40px" rounded text-color="primary">
                          <q-icon name="edit"/>
                        </q-avatar>
                        <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Lectures: 19</span>
                      </div>
                      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                        <q-avatar flat size="40px" rounded text-color="primary">
                          <q-icon name="person"/>
                        </q-avatar>
                        <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Students: 38,815</span>
                      </div>
                      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
                        <q-avatar flat size="40px" rounded text-color="primary">
                          <q-icon name="timer"/>
                        </q-avatar>
                        <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Video: 1.5 total hours</span>
                      </div>
                      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                        <q-avatar flat size="40px" rounded text-color="primary">
                          <q-icon name="flag"/>
                        </q-avatar>
                        <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Languages: English</span>
                      </div>
                      <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
                        <q-avatar flat size="40px" rounded text-color="primary">
                          <q-icon name="description"/>
                        </q-avatar>
                        <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Captions: Yes</span>
                      </div>
                    </div>
                  </q-card-section>
                  <q-separator class="q-mx-sm"/>
                  <q-card-section class="text-h6 q-pb-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    Description
                  </q-card-section>
                  <q-card-section class="text-subtitle1 q-pt-sm"
                                  :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    <p>The material of this course is also covered in my other course about web design and development
                      with
                      HTML5 & CSS3. Scroll to the bottom of this page to check out that course, too! If you're already
                      taking
                      my other course, you already have all it takes to start designing beautiful websites today!
                    </p>
                    <p>"Best web design course: If you're interested in web design, but want more than just a "how to
                      use
                      WordPress" course,I highly recommend this one." — Florian Giusti
                    </p>
                    <p>"Very helpful to us left-brained people: I am familiar with HTML, CSS, JQuery, and Twitter
                      Bootstrap,
                      but I needed instruction in web design. This course gave me practical, impactful techniques for
                      making
                      websites more beautiful and engaging." — Susan Darlene Cain
                    </p>
                  </q-card-section>
                  <q-separator class="q-mx-sm"/>
                  <q-card-section class="text-h6 q-pb-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    Instructor
                  </q-card-section>
                  <q-card-section class="q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                    <q-item class="q-pl-none">
                      <q-item-section avatar>
                        <q-avatar>
                          <img alt="" src="https://cdn.quasar.dev/img/avatar3.jpg">
                        </q-avatar>
                      </q-item-section>

                      <q-item-section>
                        <q-item-label class="text-subtitle1 text-weight-medium"
                                      :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Devonne Wallbridge
                        </q-item-label>
                        <q-item-label class="text-subtitle2 text-weight-regular q-mt-xs"
                                      :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" caption lines="1">
                          Web Developer, Designer, and Teacher
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </q-card-section>
                </div>
              </q-card>
            </q-card-section>
          </div>
          <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
            <q-card flat class="q-mr-lg q-mt-md card_style" bordered>
              <span v-for="(item,index) in data">
                <q-expansion-item
                  group="somegroup"
                  :label="item.name"
                  :default-opened="index === 0"
                  :caption="item.caption"
                  :header-class=" 'text-subtitle1'"
                >
                  <q-card>
                    <q-card-section>
                      <q-list>
                        <q-item v-for="inner_item in item.items">
                          <q-item-section avatar>
                            <q-checkbox dense v-model="inner_item.is_checked" color="primary"/>
                          </q-item-section>

                          <q-item-section>
                            <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class=""
                                          style="font-size: 0.9375rem">{{ inner_item.name }}</q-item-label>
                            <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" caption lines="1"
                                          style="font-size: 0.9375rem">{{ inner_item.time }}</q-item-label>
                          </q-item-section>
                        </q-item>
                      </q-list>
                    </q-card-section>
                  </q-card>
                </q-expansion-item>
                <q-separator/>
              </span>
            </q-card>
          </div>
        </div>
      </q-card>
    </div>
  </q-page>
</template>

<script>
import {defineComponent, ref} from 'vue'

export default defineComponent({
  name: 'MyCourses',
  components: {},
  data() {
    return {
      data: ref([{
        name: 'Course Content',
        caption: '2 / 5 | 4.4 min',
        items: [{name: '1. Welcome to this course', time: '2.4 min', is_checked: false},
          {name: '2. Watch before you start', time: '4.8 min', is_checked: false},
          {name: '3. Basic design theory', time: '5.9 min', is_checked: false},
          {name: '4. Basic fundamentals', time: '3.6 min', is_checked: false},
          {name: '5. What is ui/ux', time: '10.6 min', is_checked: false}]
      },
        {
          name: 'Web Design for Web Developers',
          caption: '1 / 4 | 4.4 min',
          items: [{name: '1. How to use Pages in Figma', time: '8.31 min', is_checked: false},
            {name: '2. What is Lo Fi Wireframe', time: '2 min', is_checked: false},
            {name: '3. How to use color in Figma', time: '5.9 min', is_checked: false},
            {name: '4. Frames vs Groups in Figma', time: '3.6 min', is_checked: false}]
        },
        {
          name: 'Build Beautiful Websites!',
          caption: '0 / 6 | 4.4 min',
          items: [{name: '1. Section & Div Block', time: '8.31 min', is_checked: false},
            {name: '2. Read-Only Version of Chat App', time: '8 min', is_checked: false},
            {name: '3. Webflow Autosave', time: '2.9 min', is_checked: false},
            {name: '4. Canvas Settings', time: '7.6 min', is_checked: false},
            {name: '5. HTML Tags', time: '10 min', is_checked: false},
            {name: '6. Footer (Chat App)', time: '9.10 min', is_checked: false}
          ]
        },

        {
          name: 'Final Project',
          caption: '2 / 3 | 4.4 min',
          items: [{name: '1. Responsive Blog Site', time: '10:0 min', is_checked: false},
            {name: '2. Responsive Portfolio', time: '13:00 min', is_checked: false},
            {name: '3. Responsive eCommerce Website', time: '15 min', is_checked: false}]
        }])
    }
  }
})
</script>

<style>
.color {
  color: rgba(47, 43, 61, 0.78)
}
</style>
