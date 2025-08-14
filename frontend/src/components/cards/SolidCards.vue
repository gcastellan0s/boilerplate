<template>
  <div class="row q-col-gutter-lg">
    <template v-for="data in solidCardData">
      <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12">
        <q-card :style="{'background-color':data.cardBg}" class="card_style no-shadow"  :class="$q.dark.isActive ? 'dark_text' : 'text-white'" bordered>
          <q-card-section class="q-pa-none">
            <q-item>
              <q-item-section side>
                <q-avatar size="50px" rounded text-color="white">
                  <Icon :icon="data.icon"/>
                </q-avatar>
              </q-item-section>
              <q-item-section class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-white'">
                {{ data.title }}
              </q-item-section>
            </q-item>
          </q-card-section>

          <q-card-section class="q-pt-none">
            <p class="ellipsis-2-lines">{{ data.text }}</p>
          </q-card-section>

          <q-item class="full-width q-mb-md">
            <q-item-section side>
              <q-avatar size="34px" round text-color="white">
                <img :src="data.avatarImg" alt=""/>
              </q-avatar>
            </q-item-section>

            <q-item-section>
              <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-white'">{{ data.avatarName }}</q-item-label>
            </q-item-section>

            <q-item-section side>
              <div class="q-gutter-xs text-white">
                <q-btn class="gt-xs" color="white" size="15px" flat dense>
                  <Icon icon="tabler:heart" class="q-mr-sm"/>
                  {{ data.likes }}
                </q-btn>
                <q-btn class="gt-xs" color="white" size="15px" flat dense>
                  <Icon icon="tabler:share" class="q-mr-sm"/>
                  {{ data.share }}
                </q-btn>
              </div>
            </q-item-section>
          </q-item>
        </q-card>
      </div>
    </template>
  </div>
</template>

<script>


import avatar1 from '../../assets/avatars/avatar-1.png'
import avatar4 from '../../assets/avatars/avatar-4.png'
import avatar8 from '../../assets/avatars/avatar-8.png'

export default {
  name: "SolidCards",
  components: {},
  data() {
    return {
      solidCardData: [
        {
          cardBg: '#16B1FF',
          title: 'Twitter Card',
          icon: 'tabler:brand-twitter',
          text: '"Turns out semicolon-less style is easier and safer in TS because most gotcha edge cases are type invalid as well."',
          avatarImg: avatar4,
          avatarName: 'Mary Vaughn',
          likes: '1.2k',
          share: '80',
        },
        {
          cardBg: '#3B5998',
          title: 'Facebook Card',
          icon: 'tabler:brand-facebook',
          text: 'You\'ve read about the importance of being courageous, rebellious and imaginative. These are all vital ingredients in an.',
          avatarImg: avatar1,
          avatarName: 'Eugene Clarke',
          likes: '3.2k',
          share: '49',
        },
        {
          cardBg: '#007BB6',
          title: 'Linkedin Card',
          icon: 'tabler:brand-linkedin',
          text: 'With the Internet spreading like wildfire and reaching every part of our daily life, more and more traffic is directed.',
          avatarImg: avatar8,
          avatarName: 'Anne Burke1',
          likes: '1.2k',
          share: '80',
        },
      ]
    }
  }
}
</script>

<style scoped>
.color {
  color: rgba(47, 43, 61, 0.78)
}

</style>
