<template>
  <q-card class="no-shadow card_style  fit q-pa-md" bordered>
    <q-card-section>
      <div class="title text-h6" :class="$q.dark.isActive ? 'dark_text' : ''">Vertical Form</div>
    </q-card-section>
    <q-item>
      <q-item-section>
        <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">First Name</q-item-label>
        <q-item-label>
          <q-input v-model="user_data.first_name" label="First Name" outlined dense></q-input>
        </q-item-label>
      </q-item-section>
    </q-item>
    <q-item>
      <q-item-section>
        <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Mail</q-item-label>
        <q-item-label>
          <q-input v-model="user_data.mail" label="Mail" outlined dense></q-input>
        </q-item-label>
      </q-item-section>
    </q-item>
    <q-item>
      <q-item-section>
        <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Password</q-item-label>
        <q-item-label>
          <q-input v-model="user_data.password" hint="Your password must be 8-20 characters long." type="password" label="Password" outlined dense></q-input>
        </q-item-label>
      </q-item-section>
    </q-item>
    <q-item>
      <q-item-section class="">
        <q-checkbox v-model="user_data.rember" :class="$q.dark.isActive ? 'dark_text' : ''" label="Remember me" outlined dense></q-checkbox>
      </q-item-section>
    </q-item>
    <q-card-actions align="left" class="q-mb-md">

      <q-btn @click="" class="" color="primary" padding="sm lg" no-caps label="Submit"/>
      <q-btn @click="" flat class="" :style="{'background-color':$q.dark.isActive ?'#42465a' : '#f1f1f2','color':$q.dark.isActive ?'#a6a8ac' : '#a8aaae'}" padding="sm lg" no-caps
             label="Reset"/>
    </q-card-actions>
  </q-card>
</template>

<script>
export default {
  name: "FormHint",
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
