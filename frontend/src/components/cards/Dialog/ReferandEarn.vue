<template>
  <div>
    <q-card bordered class="card_style no-shadow">
      <q-card-section class="text-center">
        <q-avatar>
          <Icon icon="tabler:gift"/>
        </q-avatar>
      </q-card-section>
      <q-card-section class="text-center text-h6 q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Refer & Earn
      </q-card-section>
      <q-card-section class="text-center subtitle q-py-none"
                      :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
        Use Refer & Earn modal to encourage your exiting customers refer their friends & colleague.
      </q-card-section>
      <q-card-section class="text-center">
        <q-btn text-color="white" color="primary" label="Show" @click="medium=true"
               class="card_style no-shadow" no-caps></q-btn>
      </q-card-section>
    </q-card>
    <q-dialog
      v-model="medium"
    >
      <q-card style="width: 700px; max-width: 80vw;" class="q-pa-lg">
        <q-card-section class="text-center">
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Refer & Earn</div>
          <div class="text-subtitle1" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
            Invite your friend to Quasar, if they sign up, you and your friend will get 30 days free trial
          </div>
          <q-btn icon="close" dense flat color="absolute absolute-top-right" @click="medium=false"></q-btn>
        </q-card-section>

        <q-card-section class="q-pa-none">
          <div class="row">
            <div
              v-for="(shortcut, index) in shortcuts"
              :key="shortcut.title"
              class="col-lg-4 col-md-4 col-xs-4 col-sm-4 q-pa-md text-center cursor-pointer shortcut-icon"
              :class="(index + 1) % 2 ? 'border-e' : ''"
            >
              <q-avatar :style="{'background-color':$q.dark.isActive ?'#3a3c64' : '#e8e7fd','color':$q.dark.isActive ?'#7367f0' : '#7367f0'}" rounded size="85px"
                        :text-color="$q.dark.isActive ?'primary':'primary'">
                <Icon :icon="shortcut.icon"/>
              </q-avatar>

              <div class="q-mt-md  font-weight-bold text-h6" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
                {{ shortcut.title }}
              </div>
              <span class="text-subtitle1 q-pt-lg" :class="$q.dark.isActive ?'dark_text':'text-grey-8'">{{
                  shortcut.subtitle
                }}</span>
            </div>
          </div>
        </q-card-section>
        <q-card-section>
          <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Invite your friends</div>
        </q-card-section>
        <q-card-section class="q-pa-none">
          <q-item>
            <q-item-section>
              <q-item-label class="title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                Enter your friend's email address and invite them to join Quasar 😍
              </q-item-label>
              <q-item-label>
                <q-input
                  v-model="email"
                  outlined
                  dense
                  placeholder="johnDoe@gmail.com"
                />
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-btn
                color="primary"
                label="Submit"
                class="card_style no-shadow q-mt-md"
                no-caps
              />
            </q-item-section>
          </q-item>
        </q-card-section>
        <q-card-section class="q-pa-none">
          <q-item class="full-width">
            <q-item-section>
              <q-item-label class="title" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                Share the referral link
              </q-item-label>
              <q-item-label>
                <q-input
                  v-model="refer"
                  outlined
                  dense
                  placeholder="http://referral.link"
                >
                  <template v-slot:append>
                    <q-btn flat
                           color="primary"
                           label="Copy Link"
                           class="full-width"
                           no-caps
                    />
                  </template>
                </q-input>
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <div class="text-grey-8 q-gutter-md q-mt-xs">
                <q-avatar
                  size="38px" square class="rounded-borders"
                  style="background: #e0e4ef"
                >
                  <Icon icon="tabler:brand-facebook-filled" alt="Avatar"/>
                </q-avatar>
                <q-avatar
                  size="38px" square class="rounded-borders q-ml-md "
                  style="background: #fae2df"
                >
                  <Icon icon="tabler:brand-google" alt="Avatar"/>
                </q-avatar>
                <q-avatar
                  size="38px" square class="rounded-borders q-ml-md"
                  style="background: #dbf0fd"
                >
                  <Icon icon="tabler:brand-twitter-filled" alt="Avatar"/>
                </q-avatar>
              </div>
            </q-item-section>
          </q-item>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
export default {
  name: "ReferandEarn",
  data() {
    return {
      medium: false,
      email: '',
      refer: '',
      shortcuts: [
        {
          icon: 'tabler-send',
          title: 'Send Invitation 👍🏻',
          subtitle: 'Send your referral link to your friend',
        },
        {
          icon: 'tabler-rocket',
          title: 'Registration 😎',
          subtitle: 'Let them register to our services',
        },
        {
          icon: 'tabler-keyboard',
          title: 'Free Trial  🎉',
          subtitle: 'Your friend will get 30 days free trial',
        },
      ]
    }
  }
}
</script>

<style scoped>

.subtitle {
  font-size: 0.9375rem !important;
  font-weight: 400;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}

.title {
  font-size: 0.8125rem;
  line-height: 1.25rem;
}

.dark_bg{
  background-color: #3a3c64 !important;
}
</style>
