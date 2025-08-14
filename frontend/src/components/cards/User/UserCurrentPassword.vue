<template>
  <q-card class="box q-pa-none q-ma-none no-shadow card_style" bordered>
    <q-card-section>
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div :class="$q.dark.isActive ?'dark_text':'text-grey-8'" class="text-weight-medium title">Change Password
            </div>
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="q-pt-none q-pb-sm q-px-sm">
      <div class="row">
        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 q-px-md">
          <q-list class="rounded-borders">
            <q-item class="q-pa-md bg-orange-1 rounded-borders">
              <q-item-section>
                <q-item-label class="text-subtitle1 text-weight-medium text-orange-7">
                  Ensure that these requirements are met
                  <div class="text-orange-7 text-subtitle1 text-weight-medium text-caption q-pt-sm">Minimum 8 characters
                    long, uppercase & symbol
                  </div>
                </q-item-label>
              </q-item-section>
            </q-item>
          </q-list>
        </div>
        <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12 q-pr-md">
          <q-card-section>
            <div class="title text-h6">Form Validation</div>
          </q-card-section>
          <div class="row">
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">New Password</q-item-label>
                  <q-item-label>
                    <q-input outlined dense hide-bottom-space></q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
            <div class="col-lg-6 col-md-6 col-xs-12 col-sm-12">
              <q-item>
                <q-item-section>
                  <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Confirm Password</q-item-label>
                  <q-item-label>
                    <q-input outlined dense hide-bottom-space></q-input>
                  </q-item-label>
                </q-item-section>
              </q-item>
            </div>
          </div>
        </div>
      </div>
    </q-card-section>
    <q-card-actions class="q-px-lg q-pt-none q-pb-lg" align="left">
      <q-btn color="primary" no-caps class="q-mr-sm" padding="8px 14px" label="Change Password">
      </q-btn>
    </q-card-actions>
  </q-card>
</template>

<script>

export default {
  name: "UserCurrentPassword",
  data() {
    return {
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
