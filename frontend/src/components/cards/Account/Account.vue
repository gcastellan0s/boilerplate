<template>
  <div>
    <q-card class="card_style no-shadow" bordered>
      <q-card-section class="text-h6 q-pb-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
        Profile Details
      </q-card-section>
      <q-card-section>
        <q-item>
          <q-item-section side>
            <q-avatar size="100px" rounded class="q-pl-none q-ml-none">
              <img :src="avatar1" alt=""/>
            </q-avatar>
          </q-item-section>
          <q-item-section>
            <q-item-label>
              <q-btn label="Upload new Photo" color="primary" class="card_style" no-caps padding="sm lg"></q-btn>
              <q-btn label="Reset" color="grey-2" text-color="grey-8" class="card_style q-ml-md no-shadow" no-caps
                     padding="sm lg"></q-btn>
            </q-item-label>
            <q-item-label class="subtitle q-pt-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Allowed JPG, GIF or PNG. Max size of 800K
            </q-item-label>
          </q-item-section>
        </q-item>
      </q-card-section>
      <q-separator/>
      <q-card-section>
        <div class="row q-col-gutter-lg">
          <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
            <div class="row">
              <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">First Name</q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.first_name" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Last Name</q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.last_name" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Email</q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.email" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Organization</q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.org" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Phone</q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.phone" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Address</q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.address" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">State</q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.state" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Zip Code</q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.zip_code" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">

                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Country</q-item-label>
                    <q-item-label>
                      <q-input v-model="user_data.country" outlined dense></q-input>
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Language</q-item-label>
                    <q-item-label>
                      <q-select
                        v-model="user_data.language"
                        :options="language_options"
                        outlined emit-value map-options
                        dense
                      />
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Time Zone</q-item-label>
                    <q-item-label>
                      <q-select
                        v-model="user_data.timezone"
                        :options="time_options"
                        outlined
                        dense
                      />
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-md-6  col-lg-6 col-xs-12 col-sm-12">
                <q-item>
                  <q-item-section>
                    <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Currency</q-item-label>
                    <q-item-label>
                      <q-select
                        v-model="user_data.currency"
                        :options="currency_options"
                        outlined emit-value map-options
                        dense
                      />
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
            </div>
          </div>
        </div>
      </q-card-section>
      <q-card-actions align="left" class="q-pl-lg q-mb-md">
        <q-btn label="Save Changes" color="primary" class="card_style" no-caps padding="sm md"></q-btn>
        <q-btn label="Reset" color="grey-2" text-color="grey-8" class="card_style" no-caps padding="sm md"></q-btn>
      </q-card-actions>
    </q-card>
    <q-card class="card_style no-shadow q-mt-md" bordered>
      <q-card-section>
        <div class="title" :class="$q.dark.isActive ? 'dark_text' : ''">Delete Account</div>
        <div>
          <q-checkbox model-value="false" label="I understand the consequences of deleting my account."
                      class="text-grey-8 q-mt-md"
                      :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"></q-checkbox>
        </div>
      </q-card-section>
      <q-card-actions align="left" class="q-pl-lg q-mb-md">
        <q-btn label="Delete Account" color="negative" class="card_style" no-caps padding="sm md"></q-btn>
      </q-card-actions>
    </q-card>
  </div>
</template>

<script>
import {defineComponent} from 'vue'

import avatar1 from '../../../assets/avatars/avatar-14.png'

export default defineComponent({
  name: 'Account',
  components: {},
  data() {
    return {
      avatar1,
      user_data: {
        "avatarImg": "/src/assets/images/avatars/avatar-14.png",
        "first_name": "john",
        "last_name": "Doe",
        "email": "johnDoe@example.com",
        "org": "Pixinvent",
        "phone": "+1 (917) 543-9876",
        "address": "123 Main St, New York, NY 10001",
        "state": "New York",
        "zip_code": "10001",
        "country": "USA",
        "language": "English",
        "timezone": "(GMT-11:00) International Date Line West",
        "currency": "USD"
      },
      currency_options: [
        {
          label: 'USD',
          value: 'USD'
        },
        {
          label: 'INR',
          value: 'INR'
        },
        {
          label: 'EUR',
          value: 'EUR'
        },
        {
          label: 'GBP',
          value: 'GBP'
        },
        {
          label: 'AUD',
          value: 'AUD'
        },
        {
          label: 'CAD',
          value: 'CAD'
        },
        {
          label: 'SGD',
          value: 'SGD'
        },
        {
          label: 'CHF',
          value: 'CHF'
        },
        {
          label: 'MYR',
          value: 'MYR'
        },
        {
          label: 'JPY',
          value: 'JPY'
        },
        {
          label: 'CNY',
          value: 'CNY'
        },
        {
          label: 'NZD',
          value: 'NZD'
        },
        {
          label: 'THB',
          value: 'THB'
        },
        {
          label: 'HUF',
          value: 'HUF'
        },
        {
          label: 'AED',
          value: 'AED'
        },
        {
          label: 'HKD',
          value: 'HKD'
        },
        {
          label: 'MXN',
          value: 'MXN'
        },
        {
          label: 'ZAR',
          value: 'ZAR'
        },
        {
          label: 'PHP',
          value: 'PHP'
        },
        {
          label: 'SEK',
          value: 'SEK'
        },
        {
          label: 'IDR',
          value: 'IDR'
        },
        {
          label: 'SAR',
          value: 'SAR'
        },
        {
          label: 'BRL',
          value: 'BRL'
        },
        {
          label: 'TRY',
          value: 'TRY'
        },
        {
          label: 'KES',
          value: 'KES'
        },
        {
          label: 'KRW',
          value: 'KRW'
        },
        {
          label: 'EGP',
          value: 'EGP'
        },
        {
          label: 'IQD',
          value: 'IQD'
        },
        {
          label: 'NOK',
          value: 'NOK'
        }
      ],
      language_options: [
        {
          label: 'English',
          value: 'English'
        },
        {
          label: 'Spanish',
          value: 'Spanish'
        }
      ],
      time_options: [
        '(GMT-11:00) International Date Line West',
        '(GMT-11:00) Midway Island',
        '(GMT-10:00) Hawaii',
        '(GMT-09:00) Alaska',
        '(GMT-08:00) Pacific Time (US & Canada)',
        '(GMT-08:00) Tijuana',
        '(GMT-07:00) Arizona',
        '(GMT-07:00) Chihuahua',
        '(GMT-07:00) La Paz',
        '(GMT-07:00) Mazatlan',
        '(GMT-07:00) Mountain Time (US & Canada)',
        '(GMT-06:00) Central America',
        '(GMT-06:00) Central Time (US & Canada)',
        '(GMT-06:00) Guadalajara',
        '(GMT-06:00) Mexico City',
        '(GMT-06:00) Monterrey',
        '(GMT-06:00) Saskatchewan',
        '(GMT-05:00) Bogota',
        '(GMT-05:00) Eastern Time (US & Canada)',
        '(GMT-05:00) Indiana (East)',
        '(GMT-05:00) Lima',
        '(GMT-05:00) Quito',
        '(GMT-04:00) Atlantic Time (Canada)',
        '(GMT-04:00) Caracas',
        '(GMT-04:00) La Paz',
        '(GMT-04:00) Santiago',
        '(GMT-03:30) Newfoundland',
        '(GMT-03:00) Brasilia',
        '(GMT-03:00) Buenos Aires',
        '(GMT-03:00) Georgetown',
        '(GMT-03:00) Greenland',
        '(GMT-02:00) Mid-Atlantic',
        '(GMT-01:00) Azores',
        '(GMT-01:00) Cape Verde Is.',
        '(GMT+00:00) Casablanca',
        '(GMT+00:00) Dublin',
        '(GMT+00:00) Edinburgh',
        '(GMT+00:00) Lisbon',
        '(GMT+00:00) London',
      ]
    }
  }
})
</script>

<style>
.subtitle {
  font-size: 0.875rem !important;
  font-weight: 500;
  line-height: 1.875rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}

.title {
  font-size: 1.2125rem;
  line-height: 1.25rem;
}
</style>

