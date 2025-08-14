<template>
  <q-form ref="myForm" @submit="submitForm" class="fit">
    <q-card class="no-shadow fit card_style q-pa-md" bordered>
      <q-card-section>
        <div class="title text-h6" :class="$q.dark.isActive ? 'dark_text' : ''">Form Validation</div>
      </q-card-section>

      <div class="row">
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">First Name</q-item-label>
              <q-item-label>
                <q-input ref="name" v-model="user_data.first_name"
                         :rules="[val => !!val || 'First Name is required']"
                         label="First Name" reactive-rules
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Mail</q-item-label>
              <q-item-label>
                <q-input ref="mail" reactive-rules v-model="user_data.mail" label="Mail"
                         :rules="[val => !!val || 'Mail is required']" outlined
                         dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Password</q-item-label>
              <q-item-label>
                <q-input v-model="user_data.password" ref="password" type="password" label="Password"
                         :rules="[val => !!val || 'Password is required']" outlined
                         dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Confirm Password</q-item-label>
              <q-item-label>
                <q-input v-model="user_data.confirm_password" ref="confirm_password"  type="password" label="Confirm Password"
                         :rules="[val => !!val || 'Confirm Password is required']" outlined
                         dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
      </div>


      <q-card-actions align="left" class="q-mb-md">
        <q-btn type="submit" @click="submitForm" class="card_style" color="primary" padding="sm lg" no-caps label="Submit"/>
      </q-card-actions>
    </q-card>
  </q-form>
</template>

<script>
export default {
  name: "MultipleFormValidation",
  data() {
    return {
      user_data: {}
    }
  },
  methods: {
    submitForm() {
      console.log("In Submit")
      // Trigger validation on all input fields
      this.$refs.name.validate();
      this.$refs.mail.validate();
      this.$refs.password.validate();
      this.$refs.confirm_password.validate();
    },
  }
}
</script>
