<template>
  <q-card class="no-shadow card_style  q-pa-md" bordered>
    <q-card-section>
      <div class="title text-h6" :class="$q.dark.isActive ? 'dark_text' : ''">Multiple Column</div>
    </q-card-section>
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
            <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Last Name</q-item-label>
            <q-item-label>
              <q-input v-model="user_data.last_name" label="Last Name" outlined dense></q-input>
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
            <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">City</q-item-label>
            <q-item-label>
              <q-input v-model="user_data.city" label="City" outlined dense></q-input>
            </q-item-label>
          </q-item-section>
        </q-item>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-item>
          <q-item-section>
            <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Country</q-item-label>
            <q-item-label>
              <q-input v-model="user_data.country" label="Country" outlined dense></q-input>
            </q-item-label>
          </q-item-section>
        </q-item>
      </div>
      <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
        <q-item>
          <q-item-section>
            <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Company</q-item-label>
            <q-item-label>
              <q-input v-model="user_data.company" label="Company" outlined dense></q-input>
            </q-item-label>
          </q-item-section>
        </q-item>
      </div>
      <div class="col-lg-12 col-md-12 col-xs-12 col-sm-12">
        <q-item>
          <q-item-section class="">
            <q-checkbox v-model="user_data.rember" :class="$q.dark.isActive ? 'dark_text' : ''" label="Remember me" outlined dense></q-checkbox>
          </q-item-section>
        </q-item>
      </div>
    </div>
    <q-card-actions align="left" class="q-mb-md">

      <q-btn @click="" class="" color="primary" padding="sm lg" no-caps label="Submit"/>
      <q-btn @click="" flat class="" :style="{'background-color':$q.dark.isActive ?'#42465a' : '#f1f1f2','color':$q.dark.isActive ?'#a6a8ac' : '#a8aaae'}" padding="sm lg" no-caps
             label="Reset"/>
    </q-card-actions>
  </q-card>
</template>

<script>
export default {
  name: "MultipleColumn",
  data() {
    return {
      user_data: {
        rember: false
      }
    }
  }
}
</script>

<style scoped>

.title {
  line-height: 1.25rem;
}
</style>
