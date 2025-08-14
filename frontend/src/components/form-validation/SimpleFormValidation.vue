<template>
  <q-form ref="myForm" @submit="submitForm" @reset="resetForm" class="fit">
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
                <q-input v-model="user_data.first_name" :rules="[val => !!val || 'First Name is required']"
                         label="First Name"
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
                <q-input v-model="user_data.mail" label="Mail" :rules="[val => !!val || 'Mail is required']" outlined
                         dense hide-bottom-space></q-input>
              </q-item-label>
            </q-item-section>
          </q-item>
        </div>
      </div>


      <q-card-actions align="left" class="q-mb-md">
        <q-btn type="submit" class="card_style" color="primary" padding="sm lg" no-caps label="Submit"/>
      </q-card-actions>
    </q-card>
  </q-form>
</template>

<script>
export default {
  name: "SimpleFormValidation",
  data() {
    return {
      user_data: {}
    }
  }
}
</script>
