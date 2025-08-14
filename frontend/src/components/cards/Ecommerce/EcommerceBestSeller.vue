<template>
  <q-card class="no-shadow card_style" bordered>
    <q-card-section class="q-pa-none">
      <div class="q-pa-lg">
        <div class="title font-weight-medium" :class="$q.dark.isActive ? 'dark_text' : ''">
          Congratulations, John! 🎉
        </div>
        <p class="subtitle q-mb-xs" :class="$q.dark.isActive ? 'dark_text' : ''">Top Performer of the Month</p>
        <div class="text-h5 font-weight-medium text-primary q-mb-xs">
          $52.3k
        </div>
        <q-btn color="primary" class="" no-caps padding="xs lg">View Achievements</q-btn>
      </div>
      <div class="img_style">
        <img :src="congoImg" alt="John's Avatar"/>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
import congoImg from '../../../assets/illustrations/congo-illustration.png'

export default {
  name: "EcommerceCongratulationsJohn",
  data() {
    return {
      congoImg
    }
  }
}
</script>

<style scoped>
.img_style {
  position: absolute;
  right: 10px;
  bottom: -7px;
}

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
