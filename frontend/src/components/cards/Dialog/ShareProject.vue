<template>
  <div>
    <q-card bordered class="card_style no-shadow">
      <q-card-section class="text-center">
        <q-avatar>
          <Icon icon="tabler:file-check"/>
        </q-avatar>
      </q-card-section>
      <q-card-section class="text-center text-h6 q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Share Project
      </q-card-section>
      <q-card-section class="text-center subtitle q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Quickly collect the credit card details, built in input mask and form validation support.
      </q-card-section>
      <q-card-section class="text-center">
        <q-btn text-color="white" color="primary" label="Show" @click="medium=true"
               class="card_style no-shadow" no-caps></q-btn>
      </q-card-section>
    </q-card>
    <q-dialog
      v-model="medium"
    >
      <q-card style="width: 800px; max-width: 80vw;" class="">
        <q-card-section class="text-center">
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Share Project</div>
          <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Share project with a team
            members
          </div>
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="medium=false"></q-btn>
        </q-card-section>
        <q-card-section class="">
          <q-item class="full-width">
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Add Member</q-item-label>
              <q-item-label>
                <q-select v-model="selected_member" :options="member" outlined dense map-options
                          emit-value>
                  <template v-slot:option="{ itemProps, opt, selected, toggleOption }">
                    <q-item v-bind="itemProps" dense>
                      <q-item-section side>
                        <q-avatar>
                          <q-img :src="opt.avatar" style="width: 30px; height: 30px;" alt=""/>
                        </q-avatar>
                      </q-item-section>
                      <q-item-section>
                        <q-item-label>
                          <div class="text-subtitle2" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                            {{ opt.name }}
                          </div>
                          <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                            {{ opt.email }}
                          </div>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </template>
                  <template v-slot:selected-item="{ index, opt, selected }">
                    <q-item dense>
                      <q-item-section side>
                        <q-avatar>
                          <q-img :src="opt.avatar" style="width: 30px; height: 30px;" alt=""/>
                        </q-avatar>
                      </q-item-section>
                      <q-item-section>
                        <q-item-label>
                          <div class="text-subtitle2" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                            {{ opt.name }}
                          </div>
                        </q-item-label>
                      </q-item-section>
                    </q-item>
                  </template>
                </q-select>
              </q-item-label>
            </q-item-section>
          </q-item>
        </q-card-section>

        <q-card-section class="q-pt-none row">
          <q-list class="full-width">
            <q-item-label header>{{ member.length }} Members</q-item-label>
            <template v-for="item in member">
              <q-item class="full-width">
                <q-item-section side>
                  <q-avatar>
                    <q-img :src="item.avatar" style="width: 30px; height: 30px;" alt=""/>
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label>
                    <div class="text-subtitle2" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                      {{ item.name }}
                    </div>
                    <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                      {{ item.email }}
                    </div>
                  </q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-select
                    :options="['Owner', 'Can Edit', 'Can Comment', 'Can View']"
                    text-color="primary" color="primary"
                    flat
                    dense v-model="item.permission"
                    outlined
                    class="q-ml-sm"/>
                </q-item-section>
              </q-item>
            </template>
          </q-list>
        </q-card-section>


        <q-card-section class="q-mb-md q-pt-none">
          <q-item class="full-width" dense>
            <q-item-section side>
              <q-avatar>
                <Icon icon="tabler:users"/>
              </q-avatar>
            </q-item-section>
            <q-item-section :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Public to Master - ThemeSelection
            </q-item-section>
            <q-item-section side>
              <q-btn rounded class="" style="border-radius: 8px" color="primary" padding="sm lg" no-caps
                     label="Copy Project Link"/>
            </q-item-section>
          </q-item>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>

import avatar1 from '../../../assets/avatars/avatar-1.png'
import avatar2 from '../../../assets/avatars/avatar-2.png'
import avatar3 from '../../../assets/avatars/avatar-3.png'
import avatar4 from '../../../assets/avatars/avatar-4.png'
import avatar5 from '../../../assets/avatars/avatar-5.png'
import avatar6 from '../../../assets/avatars/avatar-6.png'
import avatar7 from '../../../assets/avatars/avatar-7.png'
import avatar8 from '../../../assets/avatars/avatar-8.png'


export default {
  name: "ShareProject",
  data() {
    return {
      medium: false,
      member: [
        {
          avatar: avatar1,
          name: 'Lester Palmer',
          email: 'jerrod98@gmail.com',
          permission: 'Can Edit',
        },
        {
          avatar: avatar2,
          name: 'Mattie Blair',
          email: 'prudence.boehm@yahoo.com',
          permission: 'Owner',
        },
        {
          avatar: avatar3,
          name: 'Marvin Wheeler',
          email: 'rumet@jujpejah.net',
          permission: 'Can Comment',
        },
        {
          avatar: avatar4,
          name: 'Nannie Ford',
          email: 'negza@nuv.io',
          permission: 'Can View',
        },
        {
          avatar: avatar5,
          name: 'Julian Murphy',
          email: 'lunebame@umdomgu.net',
          permission: 'Can Edit',
        },
        {
          avatar: avatar6,
          name: 'Sophie Gilbert',
          email: 'ha@sugit.gov',
          permission: 'Can View',
        },
        {
          avatar: avatar7,
          name: 'Chris Watkins',
          email: 'zokap@mak.org',
          permission: 'Can Comment',
        },
        {
          avatar: avatar8,
          name: 'Adelaide Nichols',
          email: 'ujinomu@jigo.com',
          permission: 'Can Edit',
        },
      ],
      selected_member: {}
    }
  }
}
</script>

<style scoped>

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
