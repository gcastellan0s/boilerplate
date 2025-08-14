<template>
  <div class="row q-col-gutter-lg">
    <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
      <q-card class="shadow_custom q-py-sm q-pa-none q-ma-none">
        <q-card-section class="q-pa-none">
          <q-card-section class="q-mt-xl q-pt-xs text-center">
            <q-avatar rounded size="100px">
              <img :src="avatar1" alt="">
            </q-avatar>
          </q-card-section>
          <q-card-section class="text-h5 color q-pt-none q-pb-xs text-center" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            Selina Kyle
          </q-card-section>
          <q-card-section class="text-h5 color q-pt-none text-center">
            <q-chip dense square color="grey-2" class="text-weight-medium q-pt-none" text-color="grey">
              Admin
            </q-chip>
          </q-card-section>
          <q-card-section class="text-subtitle1 color q-pt-none">
            <div class="row">
              <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                <q-item
                >
                  <q-item-section side class="q-pr-sm">
                    <q-avatar
                      size="40px"
                      rounded
                      style="background-color: #eae8fd !important"
                    >
                      <Icon color="#7367F0" icon="tabler:checkbox"/>
                    </q-avatar>
                  </q-item-section>

                  <q-item-section class="text-left">
                    <q-item-label class="text-subtitle1 color" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                      1,230
                    </q-item-label>
                    <q-item-label class="text-caption" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                      Task Done
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
              <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
                <q-item
                >
                  <q-item-section side class="q-pr-sm">
                    <q-avatar
                      size="40px"
                      rounded
                      style="background-color: #eae8fd !important"
                    >
                      <Icon color="#7367F0" icon="tabler:briefcase"/>
                    </q-avatar>
                  </q-item-section>

                  <q-item-section class="text-left">
                    <q-item-label class="text-subtitle1 color" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                      568
                    </q-item-label>
                    <q-item-label class="text-caption" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                      Project Done
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </div>
            </div>
          </q-card-section>
          <q-separator/>
          <q-card-section class="q-pa-none"
                          :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
            <q-list dense padding>
              <q-item-label header class="q-mt-md" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">DETAILS
              </q-item-label>
              <q-item>
                <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"  class="text-subtitle1">
                    Username:
                    <span class="text-grey-6">Selina Kyle</span>
                  </span>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Email:
                    <span class="text-grey-6">irena.dubrovna@wayne.com</span>
                  </span>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Status:
                    <span class="text-grey-6"><q-chip dense square color="green-1" class="text-weight-medium"
                                                      text-color="green">Active</q-chip>
                    </span>
                  </span>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Role:
                    <span class="text-grey-6">Admin</span>
                  </span>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Tax ID:
                    <span class="text-grey-6">Tax-8894</span>
                  </span>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Contact:
                    <span class="text-grey-6">(829) 537-0057</span>
                  </span>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Language:
                    <span class="text-grey-6">English</span>
                  </span>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Country:
                    <span class="text-grey-6">USA</span>
                  </span>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
          <q-card-actions class="q-pa-none text-center q-py-md" align="center">
            <q-btn @click="edit_user_info=true" padding="8px 15px" color="primary" no-caps label="Edit" class="q-mr-sm">
            </q-btn>
            <q-btn padding="8px 15px" flat class="text-red-5 bg-red-2" no-caps label="Suspend">
            </q-btn>
          </q-card-actions>
        </q-card-section>
      </q-card>
    </div>
  </div>
  <q-dialog
    v-model="edit_user_info"
  >
    <q-card class="card_style q-pa-lg" style="min-width: 660px">
      <q-card-section class="text-center">
        <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Edit User Information
          <q-btn icon="close" v-close-popup class="float-right" flat dense></q-btn>
        </div>
        <div class="text-h6 q-mt-sm text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
          Updating user details will receive a privacy audit.
        </div>
      </q-card-section>
      <q-card-section>
        <div class="row q-col-gutter-md">
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">First Name</q-item-label>
                <q-item-label>
                  <q-input v-model="selected_user.firstName" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Last Name</q-item-label>
                <q-item-label>
                  <q-input v-model="selected_user.lastName" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Billing Email</q-item-label>
                <q-item-label>
                  <q-input v-model="selected_user.email" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Status</q-item-label>
                <q-item-label>
                  <q-input v-model="selected_user.status" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Tax Id</q-item-label>
                <q-item-label>
                  <q-input v-model="selected_user.taxId" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Contact</q-item-label>
                <q-item-label>
                  <q-input v-model="selected_user.contact" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Language</q-item-label>
                <q-item-label>
                  <q-input v-model="selected_user.language" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Country</q-item-label>
                <q-item-label>
                  <q-input v-model="selected_user.country" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12 q-pt-xs">
            <q-item class="q-py-none">
              <q-item-section class="q-py-none">
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"><q-toggle size="36px" v-model="use_as_billing_address" />
                  Use as as billing address?
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
        </div>
      </q-card-section>
      <q-card-actions align="center" class="q-mr-sm q-pt-none q-mb-none">
        <q-btn label="Submit" no-caps color="primary" padding="8px 16px" class="q-mr-sm" v-close-popup></q-btn>
        <q-btn flat label="Cancel" no-caps class="text-grey-6 bg-grey-3" padding="8px 16px" v-close-popup
               outline></q-btn>
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import {ref} from "vue";
import avatar1 from '../../../assets/avatars/avatar-1.png'

export default {
  name: "UserProfile",
  data() {
    return {
      avatar1,
      use_as_billing_address: ref(false),
      edit_user_info: ref(false),
      selected_user: ref({
        firstName: 'Selina', lastName: 'Kyle', email: 'irena.dubrovna@wayne.com',
        status: 'Active', taxId: 'Tax-8894', contact: '(829) 537-0057', language: 'English', country: 'USA'
      })
    }
  }
}
</script>

<style scoped>
.title {
  font-size: 1.125rem !important;
  font-weight: 500;
}

.subtitle {
  font-size: 0.8125rem !important;
  font-weight: 400;
  letter-spacing: normal;
}

.list_title {
  font-size: 1.125rem !important;
  font-weight: 500;
  line-height: 1.5rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}
</style>
