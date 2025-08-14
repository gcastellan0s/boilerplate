<template>
  <q-form ref="myForm" @submit="submitForm" @reset="resetForm" class="fit">
    <q-card class="no-shadow fit card_style q-pa-md" bordered>
      <q-card-section>
        <div class="title text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Form Validation</div>
      </q-card-section>
      <!-- Add your form fields here -->
      <!-- First Name -->
      <q-item>
        <q-item-section>
          <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" >First Name</q-item-label>
          <q-item-label>
            <q-input v-model="user_data.first_name" :rules="[val => !!val || 'First Name is required']"
                     label="First Name"
                     outlined dense hide-bottom-space></q-input>
          </q-item-label>
        </q-item-section>
      </q-item>
      <q-item>
        <q-item-section>
          <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Mail</q-item-label>
          <q-item-label>
            <q-input v-model="user_data.mail" label="Mail" :rules="[val => !!val || 'Mail is required']" outlined
                     dense hide-bottom-space></q-input>
          </q-item-label>
        </q-item-section>
      </q-item>
      <q-item>
        <q-item-section>
          <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Mobile</q-item-label>
          <q-item-label>
            <q-input v-model="user_data.mobile" type="number" :rules="[val => !!val || 'Mobile is required']"
                     label="Mobile" hide-bottom-space outlined dense></q-input>
          </q-item-label>
        </q-item-section>
      </q-item>
      <q-item>
        <q-item-section>
          <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Password</q-item-label>
          <q-item-label>

            <q-input v-model="user_data.password" type="password" :rules="[val => !!val || 'Password is required']"
                     label="Password" hide-bottom-space outlined dense></q-input>
          </q-item-label>
        </q-item-section>
      </q-item>
      <q-item>
        <q-item-section side class="col-2">
          <!-- Empty -->
        </q-item-section>
        <q-item-section class="q-pl-xl col-10">
          <q-checkbox :class="$q.dark.isActive ? 'dark_text' : ''" v-model="user_data.remember" label="Remember me" outlined dense></q-checkbox>
        </q-item-section>
      </q-item>
      <q-card-actions align="center" class="q-mb-md">
        <q-btn type="submit" class="" color="primary" padding="sm lg" no-caps label="Submit"/>
        <q-btn @click="" flat class="" :style="{'background-color':$q.dark.isActive ?'#42465a' : '#f1f1f2','color':$q.dark.isActive ?'#a6a8ac' : '#a8aaae'}" padding="sm lg" no-caps
             label="Reset"/>
      </q-card-actions>
    </q-card>
  </q-form>
</template>

<script>
export default {
  name: "FormValidation",
  data() {
    return {
      user_data: {
        first_name: '',
        mail: '',
        mobile: '',
        password: '',
        remember: false,
      },
    }
  },
  methods: {
    submitForm() {
      // Add validation logic here
      // Submit the form data if validation passes
      this.$refs.myForm.validate();
    },
    resetForm() {
      // Reset the form data
      this.user_data.first_name = '';
      this.user_data.mail = '';
      this.user_data.mobile = '';
      this.user_data.password = '';
      this.user_data.remember = false;
    },
  },

}
</script>

<style scoped>

.title {
  line-height: 1.25rem;
}
</style>
