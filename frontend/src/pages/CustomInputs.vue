<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Custom Radios</div>
          </q-card-section>
          <q-card-section>
            <div class="row q-col-gutter-sm">
              <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                <q-card class="card_style no-shadow" bordered>
                  <q-card-section>
                    <q-radio dense color="primary" v-model="plan" val="basic">
                      <template v-slot:default>
                        <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">Basic
                          <span class="text-caption float-right">Free</span>
                        </div>
                        <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                          Get 1 project with 1 team member.
                        </div>
                      </template>
                    </q-radio>
                  </q-card-section>
                </q-card>
              </div>
              <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                <q-card class="card_style no-shadow" bordered>
                  <q-card-section>
                    <q-radio dense color="primary" v-model="plan" val="premium">
                      <template v-slot:default>
                        <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">Premium

                          <span class="text-caption float-right">$45.80</span>
                        </div>
                        <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                          Get 5 projects with 5 team members.
                        </div>
                      </template>
                    </q-radio>
                  </q-card-section>
                </q-card>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Custom Checkboxes</div>
          </q-card-section>
          <q-card-section>
            <div class="row q-col-gutter-sm">
              <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                <q-card class="card_style no-shadow" bordered>
                  <q-card-section>
                    <q-checkbox dense color="primary" v-model="checkbox1" val="discount">
                      <template v-slot:default>
                        <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">Discount
                          <span class="text-caption float-right">20%</span>
                        </div>
                        <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                          Wow! Get 20% off on your next purchase!
                        </div>
                      </template>
                    </q-checkbox>
                  </q-card-section>
                </q-card>
              </div>
              <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                <q-card class="card_style no-shadow" bordered>
                  <q-card-section>
                    <q-checkbox dense color="primary" v-model="checkbox2" val="updates">
                      <template v-slot:default>
                        <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">Updates

                          <span class="text-caption float-right">Free</span>
                        </div>
                        <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                          Get Updates regarding related products
                        </div>
                      </template>
                    </q-checkbox>
                  </q-card-section>
                </q-card>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Custom Radios With Icon</div>
          </q-card-section>
          <q-card-section>
            <div class="row q-col-gutter-sm">
              <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12" v-for="radio in radioContent">
                <q-card class="text-center cursor-pointer card_style no-shadow fit"
                        style="border: 1px solid rgba(0, 0, 0, 0.12);"
                        @click="icon=radio.value">
                  <q-card-section>
                    <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                      <q-avatar :size="radio.icon.size">
                        <Icon :icon="radio.icon.icon"/>
                      </q-avatar>
                    </div>
                    <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                      {{ radio.title }}
                    </div>
                    <div class="text-caption ellipsis-2-lines" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                      {{ radio.desc }}
                    </div>
                  </q-card-section>

                  <q-card-actions align="center">
                    <q-radio dense color="primary" v-model="icon" :val="radio.value"></q-radio>
                  </q-card-actions>
                </q-card>
              </div>

            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Custom Checkboxes With Icon
            </div>
          </q-card-section>
          <q-card-section>
            <div class="row q-col-gutter-sm">
              <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12" v-for="check in checkboxContent">
                <q-card class="text-center cursor-pointer card_style no-shadow fit"
                        style="border: 1px solid rgba(0, 0, 0, 0.12);"
                        @click="icon_check.includes(check.value)?icon_check.splice(icon_check.indexOf(check.value),1):icon_check.push(check.value)">

                  <q-card-section>
                    <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                      <q-avatar :size="check.icon.size">
                        <Icon :icon="check.icon.icon"/>
                      </q-avatar>
                    </div>
                    <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                      {{ check.title }}
                    </div>
                    <div class="text-caption ellipsis-2-lines" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                      {{ check.desc }}
                    </div>
                  </q-card-section>

                  <q-card-actions align="center">
                    <q-checkbox dense color="primary" v-model="icon_check" :val="check.value"></q-checkbox>
                  </q-card-actions>
                </q-card>
              </div>

            </div>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Custom Radios With Image
            </div>
          </q-card-section>
          <q-card-section>
            <div class="row q-col-gutter-sm">
              <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12" v-for="check in radioContent23">
                <q-card class="text-center cursor-pointer no-shadow fit" @click="img_check = check.value">
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1 card_style">
                    <q-avatar rounded size="150px">
                      <img alt="" :src="check.bgImage" :style="img_check === check.value?{'border':' 1px solid #7367f0'}:{}"/>
                    </q-avatar>
                  </span>
                </q-card>
              </div>

            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Custom Checkboxes With Icon
            </div>
          </q-card-section>
          <q-card-section>
            <div class="row q-col-gutter-sm">
              <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12" v-for="check in checkboxContent2">
                <q-card class="text-center cursor-pointer no-shadow fit" flat
                        @click="img_check2.includes(check.value)?img_check2.splice(img_check2.indexOf(check.value),1):img_check2.push(check.value)">
                <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1 card_style">
                    <q-avatar rounded size="150px">
                      <img alt="" :src="check.bgImage" :style="img_check2 === check.value?{'border':' 1px solid #7367f0'}:{}"/>
                    </q-avatar>
                  </span>

                  <q-checkbox class="absolute absolute-top-right q-mr-sm" style="margin-top: 2px" dense color="primary" v-model="img_check2"
                              :val="check.value"></q-checkbox>
                </q-card>
              </div>

            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>

import bg1 from '../assets/pages/custom-radio-img-1.png'
import bg2 from '../assets/pages/custom-radio-img-2.png'
import bg3 from '../assets/pages/custom-radio-img-3.png'
import bg11 from '../assets/pages/custom-checkbox-img-1.png'
import bg22 from '../assets/pages/custom-checkbox-img-2.png'
import bg33 from '../assets/pages/custom-checkbox-img-3.png'

export default {
  name: "CustomInputs",
  data() {
    return {
      plan: 'basic',
      icon: 'basic',
      checkboxContent2: [
        {
          bgImage: bg11,
          value: 'basic',
        },
        {
          bgImage: bg22,
          value: 'premium',
        },
        {
          bgImage: bg33,
          value: 'enterprise',
        },
      ],
      icon_check: [],
      img_check2: [],
      img_check: '',
      radioContent23: [
        {
          bgImage: bg1,
          value: 'basic',
        },
        {
          bgImage: bg2,
          value: 'premium',
        },
        {
          bgImage: bg3,
          value: 'enterprise',
        },
      ],
      checkbox1: false,
      checkbox2: false,
      radioContent: [
        {
          title: 'Starter',
          desc: 'For freelancers who work with multiple clients',
          value: 'starter',
          icon: {
            icon: 'tabler-rocket',
            size: '28',
          },
        },
        {
          title: 'Personal',
          desc: 'Join our talented community of talented digital agencies',
          value: 'personal',
          icon: {
            icon: 'tabler-star',
            size: '28',
          },
        },
        {
          title: 'Enterprise',
          desc: 'Team plan for free upto 15 seats',
          value: 'enterprise',
          icon: {
            icon: 'tabler-crown',
            size: '28',
          },
        },
      ],
      checkboxContent: [
        {
          title: 'Backup',
          desc: 'Backup every file from your project.',
          value: 'backup',
          icon: {
            icon: 'tabler-server-2',
            size: '28',
          },
        },
        {
          title: 'Encrypt',
          desc: 'Translate your data to encrypted text.',
          value: 'encrypt',
          icon: {
            icon: 'tabler-ban',
            size: '28',
          },
        },
        {
          title: 'Site Lock',
          desc: 'Security tool to protect your website.',
          value: 'site-lock',
          icon: {
            icon: 'tabler-lock',
            size: '28',
          },
        },
      ]
    }
  }
}
</script>
