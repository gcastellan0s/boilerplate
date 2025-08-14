<template>
  <q-card class="fit no-shadow card_style q-pa-none q-ma-none" bordered>
    <q-card-section class="q-pb-none">
      <q-item dense class="q-pa-sm">
        <q-item-section>
          <q-item-label>
            <div class="title" :class="$q.dark.isActive ? 'dark_text' : ''">Activity Timeline</div>
          </q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn flat dense icon="more_vert"/>
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section class="row">
      <q-timeline class="q-mt-none col-12" :layout="layout">
        <q-timeline-entry color="orange" icon="near_me" side="left">
          <q-card style="background-color: #fde4e5" class="card_style no-shadow text-left" bordered>
            <q-card-section>
              <div class="text-subtitle2 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                <div class="row">
                  <div class="col-8">Client Meeting</div>
                  <div class="col-4 text-right text-weight-regular"
                       :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
                    Today
                  </div>
                </div>
              </div>
              <div class="text-subtitle2 text-weight-regular q-mt-xs"
                   :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                Project meeting with john @10:15am
              </div>
              <div class="text-subtitle2 q-mt-xs">
                <q-list>
                  <q-item class="q-pl-none">
                    <q-item-section avatar>
                      <q-avatar>
                        <img src="https://cdn.quasar.dev/img/avatar3.jpg" alt="">
                      </q-avatar>
                    </q-item-section>

                    <q-item-section>
                      <q-item-label :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'"
                                    class="text-subtitle2 text-weight-medium ">Lester McCarthy (Client)
                      </q-item-label>
                      <q-item-label class="text-subtitle2 text-weight-regular q-mt-xs"
                                    :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'" caption lines="1">
                        CEO of ThemeSelection
                      </q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>
              </div>
            </q-card-section>
          </q-card>
        </q-timeline-entry>

        <q-timeline-entry color="primary" icon="draw" side="right">
          <q-card style="background-color: #e8e7fd" class="card_style no-shadow" bordered>
            <q-card-section>
              <div class="text-subtitle2 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                <div class="row">
                  <div class="col-8">Create a new project for client</div>
                  <div class="col-4 text-right text-weight-regular"
                       :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
                    2 days ago
                  </div>
                </div>
              </div>
              <div class="text-subtitle2 text-weight-regular q-mt-xs"
                   :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                Add files to new design folder
              </div>
            </q-card-section>
          </q-card>
        </q-timeline-entry>

        <q-timeline-entry color="info" icon="shopping_bag" side="left">
          <q-card style="background-color: #e1f8fc" class="card_style no-shadow text-left" bordered>
            <q-card-section>
              <div class="text-subtitle2 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                <div class="row">
                  <div class="col-8">Shared 2 New Project Files</div>
                  <div class="col-4 text-right text-weight-regular"
                       :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
                    6 days ago
                  </div>
                </div>
              </div>
              <div class="text-subtitle2 text-weight-regular q-mt-xs"
                   :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
                Sent by Mollie Dixon
              </div>
              <div class="text-subtitle2 q-mt-xs">
                <q-icon size="19px" class="q-pb-xs" color="orange" name="description"/>
                <span class="text-weight-medium q-ml-xs" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">App Guidelines</span>

                <q-icon size="19px" class="q-ml-md q-pb-xs" color="green" name="dashboard"/>
                <span class="text-weight-medium q-ml-xs" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">Testing Results</span>
              </div>
            </q-card-section>
          </q-card>
        </q-timeline-entry>

        <q-timeline-entry color="grey" icon="person" side="right">
          <q-card style="background-color: #e2f7e8" class="card_style no-shadow" bordered>
            <q-card-section>

              <div class="text-subtitle2 text-weight-medium" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'">
                <div class="row">
                  <div class="col-8">Project status updated</div>
                  <div class="col-4 text-right text-weight-regular"
                       :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">
                    10 days ago
                  </div>
                </div>
              </div>
              <div class="text-subtitle2 text-weight-regular q-mt-xs"
                   :class="$q.dark.isActive ? 'dark_text' : 'text-grey-7'">
                Woocommerce iOS App Completed
              </div>
            </q-card-section>
          </q-card>
        </q-timeline-entry>

      </q-timeline>
    </q-card-section>
  </q-card>
</template>
<script>

import {useQuasar} from 'quasar'
import {computed} from 'vue'

export default {
  name: "CRMActivityTimelineCards2",
  data() {
    return {}
  },
  setup() {
    const $q = useQuasar()

    return {
      layout: computed(() => {
        let layout;

        if ($q.screen.lt.sm) {
          layout = 'dense';
        } else if ($q.screen.lt.md) {
          layout = 'comfortable';
        } else {
          layout = 'loose';
        }

        return layout;
      })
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
