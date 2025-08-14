<template>
  <div class="row q-col-gutter-lg">
    <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style fit" style="background-color: #eae8fd" bordered>
        <q-card-section horizontal>
          <q-card-section class="q-pt-xs">
            <q-card-section class="q-pa-none">
              <q-card-section class="text-h6 text-primary">
                Earn a Certificate
              </q-card-section>
              <q-card-section class="text-subtitle1 q-pt-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                Get the right professional certificate program for you.
              </q-card-section>
              <q-card-actions class="q-pa-none q-pt-lg" align="left">
                <q-btn size="15px" color="primary" no-caps label="View Programs">
                </q-btn>
              </q-card-actions>
            </q-card-section>
          </q-card-section>

          <q-card-section class="col-5 flex flex-center">
            <img width="200" alt=""
                 class="q-mr-lg"
                 :src="boyImg"
            />
          </q-card-section>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script>
import boyImg from '../../../assets/illustrations/boy-app-academy.png'

export default {
  name: "AcademyEarnCertificate",
  data() {
    return {
      boyImg
    }
  }
}
</script>

<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}

</style>
