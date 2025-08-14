<template>
  <q-card class="no-shadow card_style  fit q-pa-md" bordered>
    <q-card-section>
      <div class="title text-h6" :class="$q.dark.isActive ? 'dark_text' : ''">Form with Tabs</div>
    </q-card-section>
    <q-tabs
      v-model="tab"
      align="justify"
      :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
      active-color="primary"
      :breakpoint="0"
      style="border-bottom: 1px solid lightgrey;"
    >
      <q-tab class="text-capitalize" name="Personal Info" label="Personal Info"/>
      <q-tab class="text-capitalize" name="Account Details" label="Account Details"/>
      <q-tab class="text-capitalize" name="Social Links" label="Social Links"/>
    </q-tabs>
    <q-tab-panels class="q-px-md" v-model="tab" animated>
      <q-tab-panel name="Personal Info" class="q-pa-none">
        <div class="row">
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">First Name</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.first_name" label="First Name" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Mail</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.mail" label="Mail" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Country
                </q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.country" label="Country" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Phone No
                </q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.phone" type="number" label="Phone No" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Language
                </q-item-label>
                <q-item-label>
                  <q-select
                    outlined dense
                    v-model="user_data.language"
                    :options="options"
                    stack-label
                  >
                    <template v-slot:selected>
                      <q-chip
                        v-if="user_data.language"
                        dense
                        square
                        color="primary"
                        text-color="white"
                        class="q-my-none q-ml-xs q-mr-none"
                      >
                        {{ user_data.language.label }}
                      </q-chip>
                      <q-badge v-else>*none*</q-badge>
                    </template>
                  </q-select>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Birth Date
                </q-item-label>
                <q-item-label>
                  <q-input outlined dense v-model="user_data.birth_date" mask="date" :rules="['date']">
                    <template v-slot:append>
                      <q-icon name="event" class="cursor-pointer">
                        <q-popup-proxy cover transition-show="scale" transition-hide="scale">
                          <q-date v-model="user_data.birth_date">
                            <div class="row items-center justify-end">
                              <q-btn v-close-popup label="Close" color="primary" flat/>
                            </div>
                          </q-date>
                        </q-popup-proxy>
                      </q-icon>
                    </template>
                  </q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
        </div>
      </q-tab-panel>
      <q-tab-panel name="Account Details" class="q-pa-none">
        <div class="row">
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">User Name</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.user_name" label="User Name" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Mail</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.mail" label="Mail" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Password
                </q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.password" label="Password" type="password" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Confirm Password
                </q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.conf_password" label="Confirm Password" type="password" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
        </div>
      </q-tab-panel>
      <q-tab-panel name="Social Links" class="q-pa-none">
        <div class="row">
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Twitter</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.twitter" label="Twitter" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Facebook</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.facebook" label="Facebook" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Google+</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.google" label="Google+" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Linkedin</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.linkedin" label="Linkedin" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Quora</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.quora" label="Quora" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Instagram</q-item-label>
                <q-item-label>
                  <q-input v-model="user_data.instagram" label="Instagram" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
        </div>
      </q-tab-panel>
    </q-tab-panels>

    <q-card-actions align="left" class="q-mx-lg">

      <q-btn @click="" class="" color="primary" padding="sm lg" no-caps label="Submit"/>
      <q-btn @click="" flat class="" :style="{'background-color':$q.dark.isActive ?'#42465a' : '#f1f1f2','color':$q.dark.isActive ?'#a6a8ac' : '#a8aaae'}" padding="sm lg" no-caps
             label="Reset"/>
    </q-card-actions>
  </q-card>
</template>

<script>
export default {
  name: "FormWithTabs",
  data() {
    return {
      user_data: {
        rember: false
      },
      tab: 'Personal Info',
      model: {
        label: 'Google',
        value: 'goog'
      },
      options: [
        {
          label: 'English',
          value: 'English'
        },
        {
          label: 'French',
          value: 'French'
        },
        {
          label: 'German',
          value: 'German'
        }
      ]

    }
  }
}
</script>

<style scoped>

.title {
  line-height: 1.25rem;
}
</style>
