<template>
  <div class="row q-col-gutter-lg">
    <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
      <q-card class="no-shadow card_style q-pa-none q-ma-none no-shadow" bordered>
        <q-card-section class="q-pa-none"
                        :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
          <q-list dense padding>
            <q-item-label header class="q-mt-sm" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">ABOUT
            </q-item-label>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:user"/>
              </q-item-section>

              <q-item-section>
                <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                     Full Name:
                    <span class="text-grey-6">John Doe</span>
                  </span></q-item-section>
            </q-item>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:check"/>
              </q-item-section>
              <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Status:
                    <span class="text-grey-6">Active</span>
                  </span>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:star"/>
              </q-item-section>
              <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Role:
                    <span class="text-grey-6">Developer
                    </span>
                  </span>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:flag"/>
              </q-item-section>
              <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Country:
                    <span class="text-grey-6">USA</span>
                  </span>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:language"/>
              </q-item-section>
              <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Language:
                    <span class="text-grey-6">English</span>
                  </span>
              </q-item-section>
            </q-item>
          </q-list>
          <q-list dense padding class="q-pt-none">
            <q-item-label header class="q-mt-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">CONTACTS
            </q-item-label>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:phone"/>
              </q-item-section>

              <q-item-section>
                <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                     Contact:
                    <span class="text-grey-6">(123) 456-7890</span>
                  </span></q-item-section>
            </q-item>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:message"/>
              </q-item-section>
              <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Skype:
                    <span class="text-grey-6">john.doe</span>
                  </span>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:mail"/>
              </q-item-section>
              <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Email:
                    <span class="text-grey-6">john.doe@example.com
                    </span>
                  </span>
              </q-item-section>
            </q-item>
          </q-list>
          <q-list dense padding class="q-pt-none">
            <q-item-label header class="q-mt-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">TEAMS
            </q-item-label>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="red" icon="tabler:brand-angular"/>
              </q-item-section>

              <q-item-section>
                <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                     Backend Developer:
                    <span class="text-grey-6">(126 Members)</span>
                  </span></q-item-section>
            </q-item>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="green" icon="tabler:brand-vue"/>
              </q-item-section>
              <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    VueJS Developer:
                    <span class="text-grey-6">(98 Members)</span>
                  </span>
              </q-item-section>
            </q-item>
          </q-list>
        </q-card-section>
      </q-card>
      <q-card class="no-shadow card_style q-pa-none q-px-md q-mt-lg" bordered>
        <q-card-section class="q-pa-none"
                        :class="$q.dark.isActive ?'dark_text':'text-grey-8'">
          <q-list dense padding class="q-py-md">
            <q-item-label header class="q-mt-none" :class="$q.dark.isActive ? 'dark_text' : 'text-grey-6'">TEAMS
            </q-item-label>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:check"/>
              </q-item-section>

              <q-item-section>
                <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                     Task Compiled:
                    <span class="text-grey-6">13.5k</span>
                  </span></q-item-section>
            </q-item>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:user"/>
              </q-item-section>
              <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Connections:
                    <span class="text-grey-6">897</span>
                  </span>
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section side class="q-pr-xs">
                <Icon style="font-size: 18px" class="q-mr-xs" color="grey" icon="tabler:layout-grid-add"/>
              </q-item-section>
              <q-item-section side>
                  <span :class="$q.dark.isActive ? 'dark_text' : 'text-grey-8'" class="text-subtitle1">
                    Projects Compiled:
                    <span class="text-grey-6">146</span>
                  </span>
              </q-item-section>
            </q-item>
          </q-list>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script>
export default {
  name: "UserAbout",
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

.list_title {
  font-size: 1.125rem !important;
  font-weight: 500;
  line-height: 1.5rem;
  letter-spacing: normal !important;
  font-family: "Public Sans", sans-serif, -apple-system, blinkmacsystemfont, "Segoe UI", roboto, "Helvetica Neue", arial,"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol" !important;
  text-transform: none !important;
}
</style>
