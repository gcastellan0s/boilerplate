<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <SearchBanner title="Hello, how can we help?"
                      subtitle="or select a category to quickly find the help you require"
                      custom-class="q-mb-md"/>
        <q-card class="card_style no-shadow" bordered>
          <q-card-section class="text-h6 text-center" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Popular Articles
          </q-card-section>
          <q-card-section class="q-px-lg">
            <div class="row q-col-gutter-lg">
              <div v-for="article in artile" class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                <q-card bordered class="card_style fit no-shadow">
                  <q-card-section class="text-center">
                    <q-avatar>
                      <q-img :src="article.img" alt=""/>
                    </q-avatar>
                  </q-card-section>
                  <q-card-section class="text-center text-h6 q-py-none" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    {{ article.title }}
                  </q-card-section>
                  <q-card-section class="text-center subtitle q-py-none"
                                  :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    {{ article.subtitle }}
                  </q-card-section>
                  <q-card-section class="text-center">
                    <q-btn @click="$router.push('/help-center-getting-started')" :style="{'background-color':($q.dark.isActive ? '#3a3c64 !important' : '#e8e7fd !important')}" text-color="primary" flat label="Read More"
                           class="btn_style no-shadow" no-caps></q-btn>
                  </q-card-section>
                </q-card>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="card_style bg-grey-2 fit no-shadow" bordered>
          <q-card-section class="text-h6 text-center" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Knowledge Base
          </q-card-section>
          <q-card-section class="q-px-lg">
            <KnowledgeBase/>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="card_style no-shadow fit" bordered>
          <q-card-section class="text-h6 text-center" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Keep Learning
          </q-card-section>
          <q-card-section class="q-px-lg">
            <div class="row q-col-gutter-lg">
              <div v-for="learning in learnings" class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
                <q-card bordered class="card_style no-shadow">
                  <q-card-section class="text-center">
                    <q-avatar>
                      <q-img :src="learning.img" alt=""/>
                    </q-avatar>
                  </q-card-section>
                  <q-card-section class="text-center text-h6 q-py-none" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    {{ learning.title }}
                  </q-card-section>
                  <q-card-section class="text-center subtitle q-py-none"
                                  :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                    {{ learning.subtitle }}
                  </q-card-section>
                  <q-card-section class="text-center">
                    <q-btn @click="$router.push('/help-center-getting-started')"
          :style="{'background-color':($q.dark.isActive ? '#3a3c64 !important' : '#e8e7fd !important')}" text-color="primary"  flat label="Read More"
                           class="btn_style no-shadow" no-caps></q-btn>
                  </q-card-section>
                </q-card>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
        <q-card class="card_style no-shadow q-pa-lg bg-grey-2" bordered>
          <q-card-section class="text-h6 text-center" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Still need help?
          </q-card-section>
          <q-card-section class="text-center subtitle q-py-none"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Our specialists are always happy to help. Contact us during standard business hours or email us
            <br/>
            24/7 and we'll get back to you.
          </q-card-section>
          <q-card-actions align="center">
            <q-btn color="primary" no-caps label="Visit our community" padding="xs lg"></q-btn>
            <q-btn color="primary" no-caps label="Contact Us" padding="xs lg"></q-btn>
          </q-card-actions>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import {defineComponent} from 'vue'
import SearchBanner from "components/cards/HelpCenter/SearchBanner.vue";

import rocket from '../assets/svg/rocket.svg'
import gift from '../assets/svg/gift.svg'
import keyboard from '../assets/svg/keyboard.svg'
import discord from '../assets/svg/discord.svg'
import lightbulb from '../assets/svg/lightbulb.svg'
import laptop from '../assets/svg/laptop.svg'
import KnowledgeBase from "components/cards/HelpCenter/KnowledgeBase.vue";

export default defineComponent({
  name: 'HelpCenter',
  components: {
    KnowledgeBase,
    SearchBanner,
  },
  data() {
    return {
      artile: [{
        "slug": "getting-started",
        "title": "Getting Started",
        "img": rocket,
        "subtitle": "Whether you're new or you're a power user, this article will"
      }, {
        "slug": "first-steps",
        "title": "First Steps",
        "img": gift,
        "subtitle": "Are you a new customer wondering how to get started?"
      }, {
        "slug": "external-content",
        "title": "Add External Content",
        "img": keyboard,
        "subtitle": "This article will show you how to expand the functionality of App"
      }],
      learnings: [{
        "slug": "blogging",
        "title": "Blogging",
        "img": laptop,
        "subtitle": "Expert tips & tools to improve your website or online store using blog."
      }, {
        "slug": "inspiration-center",
        "title": "Inspiration Center",
        "img": lightbulb,
        "subtitle": "inspiration from experts to help you start and grow your big ideas."
      }, {
        "slug": "community",
        "title": "Community",
        "img": discord,
        "subtitle": "A group of people living in the same place or having a particular."
      }]
    }
  }
})
</script>

<style>
.subtitle {
  font-size: 0.9375rem !important;
  font-weight: 400;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}
</style>
