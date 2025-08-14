<template>
  <q-form ref="myForm" @submit="submitForm" class="fit">
    <q-card class="no-shadow fit card_style q-pa-md" bordered>
      <q-card-section>
        <div class="title text-h6" :class="$q.dark.isActive ? 'dark_text' : ''">Validation Types
        </div>
      </q-card-section>

      <div class="row">
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Required Validation</q-item-label>
              <q-item-label>
                <q-input ref="name" v-model="user_data.first_name"
                         :rules="[val => !!val || 'Field is required']"
                         label="First Name" reactive-rules
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Enter Number between 10 & 20</q-item-label>
              <q-item-label>
                <q-input ref="input2" type="number" reactive-rules v-model="user_data.mail"
                         :rules="[val => !!val || 'Field is required',val => val >= 10 && val <= 20 || 'Please enter a number between 10 and 20']"
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Must only consist of numbers</q-item-label>
              <q-item-label>
                <q-input ref="input3" reactive-rules v-model="user_data.input3"
                         :rules="[val => !!val || 'Field is required',val => /^\d+$/.test(val) || 'Must only consist of numbers']"
                         label="Mail"
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>

        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Must match the specified regular expression: ^([0-9]+)$</q-item-label>
              <q-item-label>
                <q-input ref="input4" reactive-rules v-model="user_data.input4"
                         :rules="[val => !!val || 'Field is required', val => /^([0-9]+)$/.test(val) || 'Must match the specified regular expression: ^([0-9]+)$']"
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>

        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Must consist of alphabetic characters only</q-item-label>
              <q-item-label>
                <q-input ref="input5" reactive-rules v-model="user_data.input5"
                         :rules="[val => !!val || 'Field is required',val => /^[A-Za-z]+$/.test(val) || 'Must consist of alphabetic characters only']"
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Length should not be less than 3 characters</q-item-label>
              <q-item-label>
                <q-input ref="input6" reactive-rules v-model="user_data.input6"
                         :rules="[val => !!val || 'Field is required',val => val.length >= 3 || 'Length should not be less than 3 characters']"
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Password Input Field</q-item-label>
              <q-item-label>
                <q-input ref="input7" type="password" reactive-rules v-model="user_data.input7"
                         :rules="[val => !!val || 'Field is required']"
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">The field must contain exactly 3 numeric digits</q-item-label>
              <q-item-label>
                <q-input ref="input8" reactive-rules v-model="user_data.input8"
                         :rules="[val => !!val || 'Field is required', val => /^\d{3}$/.test(val) || 'Must contain exactly 3 numeric digits']"
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>

        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Repeat Password</q-item-label>
              <q-item-label>
                <q-input ref="input9" reactive-rules v-model="user_data.input9"
                         :rules="[val => !!val || 'Field is required', val => val === user_data.input7 || 'Passwords do not match']"
                         type="password" label="Repeat Password"
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Only alphabetic characters, numbers, dashes, or underscores
              </q-item-label>
              <q-item-label>
                <q-input ref="input10" reactive-rules v-model="user_data.input10"
                         :rules="[val => !!val || 'Field is required', val => /^[A-Za-z0-9-_]+$/.test(val) || 'Must consist of only alphabetic characters, numbers, dashes, or underscores']"
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Must be a valid email</q-item-label>
              <q-item-label>
                <q-input ref="input11" reactive-rules v-model="user_data.input11"
                         :rules="[val => !!val || 'Field is required', val => /^[\w-]+(\.[\w-]+)*@[\w-]+(\.[\w-]+)+$/.test(val) || 'Must be a valid email']"
                         label="Email"
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
        <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
          <q-item>
            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Must be a valid URL</q-item-label>
              <q-item-label>
                <q-input ref="input12" reactive-rules v-model="user_data.input12"
                         :rules="[val => !!val || 'Field is required', val => /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/.test(val) || 'Must be a valid URL']"
                         outlined dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>


      </div>


      <q-card-actions align="left" class="q-mb-md">
        <q-btn type="submit" @click="submitForm" class="card_style" color="primary" padding="sm lg" no-caps
               label="Submit"/>
      </q-card-actions>
    </q-card>
  </q-form>
</template>

<script>
export default {
  name: "ValidationTypes",
  data() {
    return {
      user_data: {}
    }
  },
  methods: {
    submitForm() {
      // Trigger validation on all input fields
      this.$refs.name.validate();
      this.$refs.input2.validate();
      this.$refs.input3.validate();
      this.$refs.input4.validate();
      this.$refs.input5.validate();
      this.$refs.input6.validate();
      this.$refs.input7.validate();
      this.$refs.input8.validate();
      this.$refs.input9.validate();
      this.$refs.input10.validate();
      this.$refs.input11.validate();
      this.$refs.input12.validate();
    },
  }
}
</script>
