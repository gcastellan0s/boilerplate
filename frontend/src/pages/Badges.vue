<template>
  <q-page class="q-pa-lg q-mt-md">
    <div class="row q-col-gutter-lg">
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Basic</div>
          </q-card-section>
          <q-card-section class="q-gutter-md">
            <q-badge color="blue">
              #4D96F2
            </q-badge>

            <q-badge color="orange" text-color="black" label="2"/>

            <q-badge color="purple">
              <q-icon name="bluetooth" color="white"/>
            </q-badge>

            <q-badge color="red">
              12
              <q-icon name="warning" color="white" class="q-ml-xs"/>
            </q-badge>

            <div class="text-h6">
              Badge
              <q-badge color="primary">v1.0.0+</q-badge>
            </div>

            <div>
              Feature
              <q-badge color="primary">v1.0.0+</q-badge>
            </div>

            <q-item
              clickable
              v-ripple
              class="rounded-borders"
              :class="$q.dark.isActive ? 'bg-grey-9 text-white' : 'bg-grey-2'"
            >
              <q-item-section avatar>
                <q-avatar rounded>
                  <img alt="" src="https://cdn.quasar.dev/img/chaosmonkey.png">
                </q-avatar>
              </q-item-section>

              <q-item-section>
                <q-item-label>
                  Ganglia
                </q-item-label>
                <q-item-label caption>
                  <q-badge color="yellow-6" text-color="black">
                    3
                    <q-icon
                      name="warning"
                      size="14px"
                      class="q-ml-xs"
                    />
                  </q-badge>
                </q-item-label>
              </q-item-section>

              <q-item-section side>
                <span>2 min ago</span>
              </q-item-section>
            </q-item>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Color
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-md">
            <q-avatar
              size="38px" square class="rounded-borders q-ml-md"
              style="background: #fae2df"
            >
              <Icon icon="tabler:brand-google" alt="Avatar"/>
              <q-badge color="primary" floating rounded>
              </q-badge>
            </q-avatar>
            <q-avatar
              size="38px" square class="rounded-borders q-ml-md"
              style="background: #fae2df"
            >
              <Icon icon="tabler:brand-google" alt="Avatar"/>
              <q-badge color="secondary" floating rounded>
              </q-badge>
            </q-avatar>
            <q-avatar
              size="38px" square class="rounded-borders q-ml-md"
              style="background: #fae2df"
            >
              <Icon icon="tabler:brand-google" alt="Avatar"/>
              <q-badge color="info" floating rounded>
              </q-badge>
            </q-avatar>
            <q-avatar
              size="38px" square class="rounded-borders q-ml-md"
              style="background: #fae2df"
            >
              <Icon icon="tabler:brand-google" alt="Avatar"/>
              <q-badge color="negative" floating rounded>
              </q-badge>
            </q-avatar>


          </q-card-section>
        </q-card>
      </div>

      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Icons
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-md">
            <q-avatar
              size="50px" square class="rounded-borders q-ml-md"
            >
              <img alt="" :src="avatar1"/>
              <q-badge color="primary" floating round>
                <q-icon
                  name="emoji_objects"
                  size="14px"
                />
              </q-badge>
            </q-avatar>
            <q-avatar
              size="50px" square class="rounded-borders q-ml-md"
            >
              <img alt="" :src="avatar1"/>
              <q-badge color="primary" floating round>
                <q-icon
                  name="lock"
                  size="14px"
                />
              </q-badge>
            </q-avatar>
          </q-card-section>
        </q-card>
      </div>
      <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">
        <q-card class="no-shadow card_style fit" bordered>
          <q-card-section class="">
            <div class="text-h6" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
              Tabs
            </div>
          </q-card-section>
          <q-card-section class="q-gutter-md">
            <q-tabs
              v-model="tab"
              class="text-teal"
            >
              <q-tab name="mails" icon="mail" label="Mails">
                <q-badge color="orange" text-color="black" label="3" floating/>
              </q-tab>
              <q-tab name="alarms" icon="alarm" label="Alarms">
                <q-badge color="primray" text-color="white" label="5" floating/>
              </q-tab>
              <q-tab name="movies" icon="movie" label="Movies">
                <q-badge color="orange" text-color="black" label="1" floating/>
              </q-tab>
            </q-tabs>

          </q-card-section>
        </q-card>
      </div>

    </div>
  </q-page>
</template>

<script>
import avatar1 from '../assets/avatars/avatar-1.png'

export default {
  name: "Badges",
  data() {
    return {
      avatar1,
      tab: 'mail'
    }
  },
}
</script>

<style scoped>
.overlapping {
  border: 2px solid white;
  position: absolute;
}
</style>
