<template>
  <div>
    <q-card bordered class="card_style no-shadow">
      <q-card-section class="text-center">
        <q-avatar>
          <Icon icon="tabler:square"/>
        </q-avatar>
      </q-card-section>
      <q-card-section class="text-center text-h6 q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Create App
      </q-card-section>
      <q-card-section class="text-center subtitle q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Provide application data with this form to create the app dialog popup example, easy to use in any page.
      </q-card-section>
      <q-card-section class="text-center">
        <q-btn text-color="white" color="primary" label="Show" @click="medium=true"
               class="card_style no-shadow" no-caps></q-btn>
      </q-card-section>
    </q-card>
    <q-dialog
      v-model="medium"
    >
      <q-card style="width: 700px; max-width: 80vw;" class="q-pa-sm">
        <q-card-section class="text-center">
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Create App</div>
          <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Provide data with this form to create your app.
          </div>
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="medium=false"></q-btn>
        </q-card-section>

        <q-card-section class="q-pt-none row q-col-gutter-lg">
          <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
            <template v-for="app in createApp">
              <q-item dense clickable class="card_style text-left q-my-sm" @click="active_app=app">
                <q-item-section side>
                  <q-avatar
                    size="34" rounded :color="!(active_app.title===app.title)?'grey-2':'primary'"
                    :text-color="!(active_app.title===app.title)?'grey-8':'white'"
                    :class="$q.dark.isActive?((active_app.title===app.title)?'':'bg_ dark_text'):''"
                  >
                    <Icon :icon="app.icon"/>
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{ app.title }}</q-item-label>
                  <q-item-label caption :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">{{
                      app.subtitle
                    }}
                  </q-item-label>
                </q-item-section>
              </q-item>
            </template>
          </div>

          <div class="col-lg-8 col-md-8 col-xs-12 col-sm-12" v-if="active_app.title=='Details'">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Application Name</q-item-label>
                <q-item-label>
                  <q-input v-model="application_name" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-list class="card-list">
              <q-item tag="label"
                      v-for="category in categories"
                      :key="category.title"
              >
                <q-item-section side>
                  <q-avatar
                    size="34" rounded :style="{'background-color':category.color}" :text-color="category.text_color"
                  >
                    <Icon :icon="category.icon"/>
                  </q-avatar>
                </q-item-section>

                <q-item-section>
                  <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
                    {{ category.title }}
                    <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
                      {{
                        category.subtitle
                      }}
                    </div>
                  </q-item-label>
                </q-item-section>

                <q-item-section side>
                  <q-radio color="blue" v-model="selected_category" :val="category.slug"/>
                </q-item-section>
              </q-item>
            </q-list>
          </div>
          <div class="col-lg-8 col-md-8 col-xs-12 col-sm-12" v-if="active_app.title=='Database'">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Database Name</q-item-label>
                <q-item-label>
                  <q-input v-model="application_name" outlined dense></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-list class="card-list">
              <q-item-label header>Select Database Engine</q-item-label>
              <q-item tag="label" class="q-my-sm"
                      v-for="category in databases"
                      :key="category.title"
              >
                <q-item-section side>
                  <q-avatar
                    size="34" rounded
                    :style="{'background-color':category.color}" :text-color="category.text_color"
                  >
                    <Icon :icon="category.icon"/>
                  </q-avatar>
                </q-item-section>

                <q-item-section>
                  <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
                    {{ category.title }}
                    <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
                      {{
                        category.subtitle
                      }}
                    </div>
                  </q-item-label>
                </q-item-section>

                <q-item-section side>
                  <q-radio color="blue" v-model="selected_category" :val="category.slug"/>
                </q-item-section>
              </q-item>
            </q-list>
          </div>
          <div class="col-lg-8 col-md-8 col-xs-12 col-sm-12" v-if="active_app.title=='Frameworks'">
            <q-list class="card-list">
              <q-item tag="label"
                      v-for="category in frameworks"
                      :key="category.title" class="q-my-sm"
              >
                <q-item-section side>
                  <q-avatar
                    size="34" rounded :style="{'background-color':category.color}" :text-color="category.text_color"
                  >
                    <Icon :icon="category.icon"/>
                  </q-avatar>
                </q-item-section>

                <q-item-section>
                  <q-item-label class="list_title" :class="$q.dark.isActive ? 'dark_text' : ''">
                    {{ category.title }}
                    <div class="text-caption" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
                      {{
                        category.subtitle
                      }}
                    </div>
                  </q-item-label>
                </q-item-section>

                <q-item-section side>
                  <q-radio color="blue" v-model="selected_category" :val="category.slug"/>
                </q-item-section>
              </q-item>
            </q-list>
          </div>
          <div class="col-lg-8 col-md-8 col-xs-12 col-sm-12" v-if="active_app.title=='Submit'">
            <q-card class="no-shadow no-border text-center">
              <q-card-section class="text-center">
                <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"> Submit 🥳</div>
                <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                  Submit to kickstart your project.
                </div>
              </q-card-section>
              <q-card-section class="items-center items-center">
                <q-img :src="laptopGirl" class="q-mb-md" width="176px" alt=""/>
              </q-card-section>
            </q-card>
          </div>
          <div class="col-lg-8 col-md-8 col-xs-12 col-sm-12" v-if="active_app.title=='Billing'">
            <q-card-section class="q-pt-none row">
              <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Card Number</q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.card_number" label="Card Number" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>

              <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Name</q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.name" label="Name" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Expiry
                    </q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.expiry" type="number" label="Expiry" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">CVV
                    </q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.cvv" label="CVV" type="number" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
                <q-toggle v-model="user_data.payment_method" val="Save Card for future billing" class="q-ml-xs"
                          label="Set as primary card"></q-toggle>
              </div>
            </q-card-section>
          </div>
          <q-card-section class="offset-4 col-lg-8 col-md-8 col-xs-12 col-sm-12">
            <q-btn class="card_style float-right" color="primary" no-caps label="Next"
                   icon-right="arrow_forward"/>
            <q-btn class="card_style float-left" text-color="grey-8" color="grey-4" no-caps
                   icon="arrow_back"
                   label="Previous"/>
          </q-card-section>
        </q-card-section>


      </q-card>
    </q-dialog>
  </div>
</template>

<script>

import laptopGirl from '../../../assets/illustrations/laptop-girl.png'

export default {
  name: "Createapp",
  data() {
    return {
      laptopGirl,
      medium: false,
      active_app: {
        icon: 'tabler-clipboard',
        title: 'Details',
        subtitle: 'Enter Details',
      },
      selected_category: '',
      application_name: '',
      user_data: {
        card_number: '',
        name: '',
        expiry: '',
        cvv: '',
        payment_method: false,
      },
      createApp: [
        {
          icon: 'tabler-clipboard',
          title: 'Details',
          subtitle: 'Enter Details',
        },
        {
          icon: 'tabler-box',
          title: 'Frameworks',
          subtitle: 'Select Framework',
        },
        {
          icon: 'tabler-database',
          title: 'Database',
          subtitle: 'Select Database',
        },
        {
          icon: 'tabler-credit-card',
          title: 'Billing',
          subtitle: 'Payment Details',
        },
        {
          icon: 'tabler-check',
          title: 'Submit',
          subtitle: 'submit',
        },
      ],

    }
  },
  computed: {
    categories() {
      return [
        {
          icon: 'tabler-briefcase',
          text_color: 'info',
          color: this.$q.dark.isActive ? '#314d63' : '#e1f8fc',
          title: 'CRM Application',
          subtitle: 'Scales with any business',
          slug: 'crm-application',
        },
        {
          icon: 'tabler-shopping-cart',
          color: this.$q.dark.isActive ? '#324b50' : '#e1f6e8',
          text_color: 'positive',
          title: 'Ecommerce Platforms',
          subtitle: 'Grow Your Business With App',
          slug: 'ecommerce-application',
        },
        {
          icon: 'tabler-device-laptop',
          text_color: 'negative',
          color: this.$q.dark.isActive ? '#4e394b' : '#fde4e3',
          title: 'Online Learning platform',
          subtitle: 'Start learning today',
          slug: 'online-learning-application',
        },
      ]
    },
    frameworks() {
      return [
        {
          icon: 'tabler-brand-react-native',
          text_color: 'info',
          color: this.$q.dark.isActive ? '#314d63' : '#e1f8fc',
          title: 'React Native',
          subtitle: 'Create truly native apps',
          slug: 'react-framework',
        },
        {
          icon: 'tabler-brand-angular',
          text_color: 'negative',
          color: this.$q.dark.isActive ? '#4e394b' : '#fde4e3',
          title: 'Angular',
          subtitle: 'Most suited for your application',
          slug: 'angular-framework',
        },
        {
          icon: 'tabler-brand-html5',
          color: this.$q.dark.isActive ? '#51454a' : '#ffefe2',
          text_color: 'warning',
          title: 'HTML',
          subtitle: 'Progressive Framework',
          slug: 'html-framework',
        },
        {
          icon: 'tabler-brand-python',
          text_color: 'primary',
          color: this.$q.dark.isActive ? '#3a3c64' : '#e8e7fd',
          title: 'Python',
          subtitle: 'js web frameworks',
          slug: 'js-framework',
        },
      ]
    },
    databases() {
      return [
        {
          icon: 'tabler-brand-firebase',
          text_color: 'negative',
          color: this.$q.dark.isActive ? '#4e394b' : '#fde4e3',
          title: 'Firebase',
          subtitle: 'Cloud Firestore',
          slug: 'firebase-database',
        },
        {
          icon: 'tabler-brand-amazon',
          color: this.$q.dark.isActive ? '#51454a' : '#ffefe2',
          text_color: 'warning',
          title: 'AWS',
          subtitle: 'Amazon Fast NoSQL Database',
          slug: 'aws-database',
        },
        {
          icon: 'tabler-database',
          text_color: 'info',
          color: this.$q.dark.isActive ? '#314d63' : '#e1f8fc',
          title: 'MySQL',
          subtitle: 'Basic MySQL database',
          slug: 'mysql-database',
        },
      ]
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

.bg_ {
  background-color: #383c53 !important;
}
</style>
