<template>
  <q-card class="card_style" style="min-width: 580px">
    <q-card-section class="q-pt-lg">
      <div class="row q-col-gutter-md q-mx-none">
        <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
          <q-card @click="selectedSection = 'builder'" :style="selectedSection === 'builder'? 'border-color: #7367F0':''"
                  class="no-shadow cursor-pointer q-pa-sm"
                  bordered>
            <q-card-section class="text-center">
              <Icon icon="tabler:building-community" style="color:grey;font-size: 28px"></Icon>
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                   class="text-subtitle1">I am the builder
              </div>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="q-mt-sm" caption lines="2">List property as Builder, list your project and get
                highest reach fast.
              </q-item-label>
              <q-radio class="q-mt-sm" size="32px" dense color="primary" v-model="selectedSection" val="builder">
              </q-radio>
            </q-card-section>
          </q-card>
        </div>
        <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
          <q-card @click="selectedSection = 'owner'" :style="selectedSection === 'owner'? 'border-color: #7367F0':''"
                  class="no-shadow cursor-pointer q-pa-sm"
                  bordered>
            <q-card-section class="text-center">
              <Icon icon="tabler:diamond" style="color:grey;font-size: 28px"></Icon>
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                   class="text-subtitle1">I am the owner
              </div>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="q-mt-sm" caption lines="2">Submit property as an Individual. Lease, Rent or Sell at
                the best price.
              </q-item-label>
              <q-radio class="q-mt-sm" size="32px" dense color="primary" v-model="selectedSection" val="owner">
              </q-radio>
            </q-card-section>
          </q-card>
        </div>
        <div class="col-lg-4 col-md-4 col-xs-12 col-sm-12">
          <q-card @click="selectedSection = 'broker'" :style="selectedSection === 'broker'? 'border-color: #7367F0':''"
                  class="no-shadow cursor-pointer q-pa-sm"
                  bordered>
            <q-card-section class="text-center">
              <Icon icon="tabler:briefcase" style="color:grey;font-size: 28px"></Icon>
              <div :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                   class="text-subtitle1">I am the broker
              </div>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="q-mt-sm" caption lines="2">Earn highest commission by listing your clients properties
                at best price.
              </q-item-label>
              <q-radio class="q-mt-sm" size="32px" dense color="primary" v-model="selectedSection" val="broker">
              </q-radio>
            </q-card-section>
          </q-card>
        </div>
      </div>
    </q-card-section>
    <q-card-section>
        <div class="row q-col-gutter-md">
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">First Name</q-item-label>
                <q-item-label>
                  <q-input v-model="selectedUser.firstName" placeholder="John" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Last Name</q-item-label>
                <q-item-label>
                  <q-input v-model="selectedUser.lastName" placeholder="Doe" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Username</q-item-label>
                <q-item-label>
                  <q-input v-model="selectedUser.username" placeholder="John.Doe" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Password</q-item-label>
                <q-item-label>
                  <q-input v-model="selectedUser.password" placeholder="Password" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Email</q-item-label>
                <q-item-label>
                  <q-input v-model="selectedUser.email" placeholder="john.doe@email.com" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
          <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
            <q-item>
              <q-item-section>
                <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Contact</q-item-label>
                <q-item-label>
                  <q-input v-model="selectedUser.contact" placeholder="7897897899" outlined dense hide-bottom-space></q-input>
                </q-item-label>
              </q-item-section>
            </q-item>
          </div>
        </div>
      </q-card-section>
  </q-card>
</template>
<script>
import {ref} from "vue";

export default {
  name: "PersonalDetails",
  data() {
    return {
      selectedSection: ref('builder'),
      selectedUser: ref({})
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
</style>
